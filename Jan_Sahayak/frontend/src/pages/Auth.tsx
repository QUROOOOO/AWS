import { useState, useEffect } from 'react';
import { User, Video, PenTool, Image as ImageIcon, Briefcase, Handshake, Youtube, Instagram, Twitter, Linkedin, Check, Edit3 } from 'lucide-react';
import Logo from '../components/Logo';
import './Auth.css';

const ROLES = [
  { id: 'creator', label: 'Creator', icon: Video },
  { id: 'editor', label: 'Video Editor', icon: User },
  { id: 'writer', label: 'Scriptwriter', icon: PenTool },
  { id: 'designer', label: 'Designer', icon: ImageIcon },
  { id: 'manager', label: 'Manager', icon: Briefcase },
  { id: 'brand', label: 'Brand/Sponsor', icon: Handshake },
  { id: 'other', label: 'Other', icon: Edit3 },
];

const PLATFORMS = [
  { id: 'youtube', label: 'YouTube', icon: Youtube },
  { id: 'instagram', label: 'Instagram', icon: Instagram },
  { id: 'x', label: 'X (Twitter)', icon: Twitter },
  { id: 'linkedin', label: 'LinkedIn', icon: Linkedin },
];

export default function Auth() {
  const [step, setStep] = useState<'phone' | 'otp' | 'profile'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [errorLine, setErrorLine] = useState('');

  // Profile Data
  const [fullName, setFullName] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('');

  // Lock body scroll on Auth mount
  useEffect(() => {
    document.body.classList.add('auth-active');
    return () => {
      document.body.classList.remove('auth-active');
    };
  }, []);

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length >= 10) {
       setStep('otp');
       setErrorLine('');
    }
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const enteredOtp = otp.join('');
    if (enteredOtp === '123456') {
      setStep('profile');
    } else {
      setErrorLine('Invalid OTP. Hint: Use 123456');
      setOtp(['', '', '', '', '', '']);
      document.getElementById('otp-0')?.focus();
    }
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName && selectedRole && selectedPlatform) {
      localStorage.setItem('vibe_user_auth', JSON.stringify({
         name: fullName,
         role: selectedRole,
         platform: selectedPlatform,
         phone: phone
      }));
      window.location.href = '/dashboard';
    } else {
      setErrorLine('Please complete all fields to continue.');
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value !== '' && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      prevInput?.focus();
    }
  };

  return (
    <div className="auth-page">
      {/* Dot grid background pattern */}
      <div className="auth-dot-grid" />

      <div className="auth-container">
        {/* Hero Section */}
        <div className="auth-hero">
          <Logo />
          <div className="auth-hero-text">
            <h1 className="auth-display dot-display">
              BEYOND<br />CREATION.
            </h1>
            <p className="auth-subtitle body-medium text-muted">
              The definitive ecosystem for creators.
            </p>
          </div>
          <div className="auth-hero-accent">
            <span className="n-dot n-dot-pulse" />
          </div>
        </div>

        {/* Form Card */}
        <div className={`auth-card n-card ${step === 'profile' ? 'auth-card-profile' : ''}`}>
          
          {step === 'phone' && (
            <form onSubmit={handlePhoneSubmit} className="auth-form auth-fade-in">
              <div className="auth-form-header">
                <h2 className="headline-medium">Enter Vault</h2>
                <p className="body-small text-muted">Authenticate via mobile number</p>
              </div>
              
              <div className="auth-input-row">
                <span className="auth-country-code">+91</span>
                <div className="auth-divider-v" />
                <input 
                  type="tel" 
                  placeholder="00000 00000" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                  maxLength={10}
                  autoFocus
                  className="n-input auth-phone-input"
                />
              </div>
              
              <button 
                type="submit" 
                className={`n-btn ${phone.length >= 10 ? 'n-btn-primary' : 'n-btn-disabled'}`}
                disabled={phone.length < 10}
              >
                Send Secure OTP
              </button>
            </form>
          )}

          {step === 'otp' && (
            <form onSubmit={handleOtpSubmit} className="auth-form auth-fade-in">
              <div className="auth-form-header">
                <div>
                  <h2 className="headline-medium">Verify Identity</h2>
                  <p className="body-small text-muted">Code sent to +91 {phone}</p>
                </div>
                <button 
                  type="button" 
                  className="auth-link-btn body-small"
                  onClick={() => setStep('phone')}
                >
                  Change
                </button>
              </div>
              
              <div className="auth-otp-row">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    className="auth-otp-input headline-medium"
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    autoFocus={idx === 0}
                  />
                ))}
              </div>

              {errorLine && <p className="body-small error-text">{errorLine}</p>}
              
              <button 
                type="submit" 
                className={`n-btn ${otp.every(d => d !== '') ? 'n-btn-primary' : 'n-btn-disabled'}`}
                disabled={!otp.every(d => d !== '')}
              >
                Enter Ecosystem
              </button>
            </form>
          )}

          {step === 'profile' && (
            <form onSubmit={handleProfileSubmit} className="auth-form auth-fade-in">
              <div className="auth-form-header">
                <h2 className="headline-medium">Build Your Profile</h2>
                <p className="body-small text-muted">Tailor the ecosystem to your needs.</p>
                {errorLine && <p className="body-small error-text" style={{marginTop: '8px'}}>{errorLine}</p>}
              </div>

              <div className="auth-profile-scroll">
                <div className="auth-section">
                  <label className="label-medium">Display Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Marques Brownlee" 
                    value={fullName}
                    onChange={(e) => { setFullName(e.target.value); setErrorLine(''); }}
                    className="n-input"
                  />
                </div>

                <div className="auth-section">
                  <label className="label-medium">Your Persona</label>
                  <div className="auth-role-grid">
                    {ROLES.map(role => (
                      <button
                        key={role.id}
                        type="button"
                        className={`auth-role-card ${selectedRole === role.id ? 'selected' : ''} ${role.id === 'other' ? 'inverted' : ''}`}
                        onClick={() => { setSelectedRole(role.id); setErrorLine(''); }}
                      >
                        <role.icon size={18} strokeWidth={1.5} />
                        <span className="body-small">{role.label}</span>
                        {selectedRole === role.id && <Check size={14} className="auth-check" />}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="auth-section">
                  <label className="label-medium">Primary Platform</label>
                  <div className="auth-platform-row">
                    {PLATFORMS.map(platform => (
                      <button
                        key={platform.id}
                        type="button"
                        className={`auth-platform-chip ${selectedPlatform === platform.id ? 'selected' : ''}`}
                        onClick={() => { setSelectedPlatform(platform.id); setErrorLine(''); }}
                      >
                        <platform.icon size={14} strokeWidth={1.5} />
                        <span>{platform.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button 
                type="submit" 
                className={`n-btn ${(fullName && selectedRole && selectedPlatform) ? 'n-btn-accent' : 'n-btn-disabled'}`}
              >
                Enter Ecosystem
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
