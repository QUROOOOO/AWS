import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as cognito from 'aws-cdk-lib/aws-cognito';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as s3 from 'aws-cdk-lib/aws-s3';
import * as s3n from 'aws-cdk-lib/aws-s3-notifications';
import * as path from 'path';

export class BackendStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // ==========================================
    // 1. AUTHENTICATION: Cognito User Pool
    // ==========================================
    // Set up passwordless SMS-based OTP login
    const userPool = new cognito.UserPool(this, 'VibeCollabUserPool', {
      userPoolName: 'VibeCollabUsers',
      selfSignUpEnabled: true,
      signInAliases: { phone: true }, // WhatsApp-first aesthetic
      autoVerify: { phone: true },
      passwordPolicy: {
        minLength: 8,
        requireLowercase: false,
        requireUppercase: false,
        requireDigits: false,
        requireSymbols: false,
      },
      removalPolicy: cdk.RemovalPolicy.DESTROY, // For hackathon purposes
    });

    const userPoolClient = new cognito.UserPoolClient(this, 'VibeCollabAppClient', {
      userPool,
      generateSecret: false,
      authFlows: {
        custom: true, // For OTP Flow Custom Auth Challenges
        userSrp: true,
      },
    });

    // ==========================================
    // 2. DATABASE & STORAGE
    // ==========================================
    // Users Table (Profiles, Metadata, Matchmaker)
    const usersTable = new dynamodb.Table(this, 'UsersTable', {
      partitionKey: { name: 'userId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });

    // Ideas & Trends Table (The Spark & Research Vault)
    const contentTable = new dynamodb.Table(this, 'ContentTable', {
      partitionKey: { name: 'contentId', type: dynamodb.AttributeType.STRING },
      sortKey: { name: 'userId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY,
    });
    
    // Add GSI to fetch all content for a user easily
    contentTable.addGlobalSecondaryIndex({
      indexName: 'UserContentIndex',
      partitionKey: { name: 'userId', type: dynamodb.AttributeType.STRING },
      sortKey: { name: 'createdAt', type: dynamodb.AttributeType.STRING },
    });

    // S3 Bucket for Static Images (Rich Notes)
    const imageBucket = new s3.Bucket(this, 'VibeCollabImageBucket', {
      publicReadAccess: true,
      blockPublicAccess: new s3.BlockPublicAccess({
        blockPublicAcls: false,
        blockPublicPolicy: false,
        ignorePublicAcls: false,
        restrictPublicBuckets: false,
      }),
      cors: [
        {
          allowedMethods: [s3.HttpMethods.GET, s3.HttpMethods.POST, s3.HttpMethods.PUT],
          allowedOrigins: ['*'],
          allowedHeaders: ['*'],
        },
      ],
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
    });

    // S3 Bucket for Video Uploads (Repurpose Lab)
    const videoBucket = new s3.Bucket(this, 'VibeCollabVideoBucket', {
      cors: [
        {
          allowedMethods: [s3.HttpMethods.GET, s3.HttpMethods.POST, s3.HttpMethods.PUT],
          allowedOrigins: ['*'], // Update with frontend URL in production
          allowedHeaders: ['*'],
        },
      ],
      removalPolicy: cdk.RemovalPolicy.DESTROY,
      autoDeleteObjects: true,
    });

    // ==========================================
    // 3. COMPUTE: AWS Lambda Functions
    // ==========================================
    // Shared NodeJs Lambda properties
    const lambdaProps = {
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: 'index.handler',
      environment: {
        USERS_TABLE: usersTable.tableName,
        CONTENT_TABLE: contentTable.tableName,
        USER_POOL_ID: userPool.userPoolId,
        REGION: cdk.Stack.of(this).region,
      },
    };

    // The Spark (Save Idea) Handler
    const sparkHandler = new lambda.Function(this, 'SparkHandler', {
      ...lambdaProps,
      code: lambda.Code.fromAsset(path.join(__dirname, 'handlers/spark')),
    });
    contentTable.grantReadWriteData(sparkHandler);

    // Bedrock Generator Handler
    const generateHandler = new lambda.Function(this, 'GenerateHandler', {
      ...lambdaProps,
      code: lambda.Code.fromAsset(path.join(__dirname, 'handlers/generate')),
      timeout: cdk.Duration.seconds(15), // AI needs more time
    });
    
    // Grant Bedrock permissions to the generateHandler
    generateHandler.addToRolePolicy(new cdk.aws_iam.PolicyStatement({
      actions: ['bedrock:InvokeModel'],
      resources: ['*'], // In production, scope to specific model ARNs
    }));

    // Repurpose Video Async Handler
    const repurposeHandler = new lambda.Function(this, 'RepurposeHandler', {
      ...lambdaProps,
      code: lambda.Code.fromAsset(path.join(__dirname, 'handlers/repurpose')),
      timeout: cdk.Duration.seconds(30),
      environment: {
        ...lambdaProps.environment,
        VIDEO_BUCKET: videoBucket.bucketName,
      }
    });
    
    videoBucket.grantReadWrite(repurposeHandler);
    // S3 Object Created Event -> Lambda
    videoBucket.addEventNotification(s3.EventType.OBJECT_CREATED, new s3n.LambdaDestination(repurposeHandler));

    // Image Upload Presigned URL Generator
    const uploadHandler = new lambda.Function(this, 'UploadHandler', {
      ...lambdaProps,
      code: lambda.Code.fromAsset(path.join(__dirname, 'handlers/upload')),
      environment: {
        ...lambdaProps.environment,
        IMAGE_BUCKET: imageBucket.bucketName,
      }
    });
    
    // Grant permissions so Lambda can sign URLs for putting objects
    imageBucket.grantWrite(uploadHandler);

    // ==========================================
    // 4. ROUTING: API Gateway
    // ==========================================
    const api = new apigateway.RestApi(this, 'VibeCollabApi', {
      restApiName: 'VibeCollab Service',
      defaultCorsPreflightOptions: {
        allowOrigins: apigateway.Cors.ALL_ORIGINS,
        allowMethods: apigateway.Cors.ALL_METHODS,
      }
    });

    // Create the Cognito Authorizer
    const authorizer = new apigateway.CognitoUserPoolsAuthorizer(this, 'VibeCollabAuthorizer', {
      cognitoUserPools: [userPool],
    });

    // POST /spark -> Save raw ideas
    const sparkResource = api.root.addResource('spark');
    sparkResource.addMethod('POST', new apigateway.LambdaIntegration(sparkHandler), {
      authorizer,
      authorizationType: apigateway.AuthorizationType.COGNITO,
    });

    // POST /generate -> AI hook & pitch generation
    const generateResource = api.root.addResource('generate');
    generateResource.addMethod('POST', new apigateway.LambdaIntegration(generateHandler), {
      authorizer,
      authorizationType: apigateway.AuthorizationType.COGNITO,
    });

    // POST /upload -> Get S3 Presigned URL for Image Uploads
    const uploadResource = api.root.addResource('upload');
    uploadResource.addMethod('POST', new apigateway.LambdaIntegration(uploadHandler), {
      authorizer,
      authorizationType: apigateway.AuthorizationType.COGNITO,
    });

    // Outputs to use in Frontend
    new cdk.CfnOutput(this, 'ApiEndpoint', { value: api.url });
    new cdk.CfnOutput(this, 'UserPoolId', { value: userPool.userPoolId });
    new cdk.CfnOutput(this, 'UserPoolClientId', { value: userPoolClient.userPoolClientId });
    new cdk.CfnOutput(this, 'UsersTableName', { value: usersTable.tableName });
    new cdk.CfnOutput(this, 'ContentTableName', { value: contentTable.tableName });
    new cdk.CfnOutput(this, 'VideoBucketName', { value: videoBucket.bucketName });
    new cdk.CfnOutput(this, 'ImageBucketName', { value: imageBucket.bucketName });
  }
}
