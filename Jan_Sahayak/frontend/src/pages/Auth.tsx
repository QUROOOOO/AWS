import { useState } from 'react';
import Logo from '../components/Logo';
import './Auth.css';

export default function Auth() {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [errorLine, setErrorLine] = useState('');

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
    // Mock OTP Validation for Prototype
    if (enteredOtp === '123456') {
      window.location.href = '/dashboard';
    } else {
      setErrorLine('Invalid OTP. Hint: Use 123456 for testing.');
      setOtp(['', '', '', '', '', '']);
      document.getElementById('otp-0')?.focus();
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-header">
        <Logo />
      </div>

      <div className="auth-card glass-panel-elevated">
        {step === 'phone' ? (
          <form onSubmit={handlePhoneSubmit} className="auth-form">
            <h2 className="headline-small">Welcome Back</h2>
            <p className="body-medium text-muted">Enter your mobile number to continue</p>
            
            <div className="input-group">
              <span className="country-code">+91</span>
              <input 
                type="tel" 
                placeholder="000 000 0000" 
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                maxLength={10}
                autoFocus
                className="phone-input title-large"
              />
            </div>
            
            <button 
              type="submit" 
              className={`primary-btn ${phone.length >= 10 ? 'active' : ''}`}
              disabled={phone.length < 10}
            >
              Get OTP
            </button>
          </form>
        ) : (
          <form onSubmit={handleOtpSubmit} className="auth-form">
            <h2 className="headline-small">Verify Number</h2>
            <p className="body-medium text-muted">OTP sent to +91 {phone}</p>
            {errorLine && <p className="body-small" style={{ color: 'var(--md-sys-color-error)' }}>{errorLine}</p>}
            
            <div className="otp-group">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  id={`otp-${idx}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  className="otp-input title-large"
                  onChange={(e) => {
                    const newOtp = [...otp];
                    newOtp[idx] = e.target.value.replace(/\D/g, '');
                    setOtp(newOtp);
                    if (e.target.value && idx < 5) {
                      document.getElementById(`otp-${idx + 1}`)?.focus();
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
                      document.getElementById(`otp-${idx - 1}`)?.focus();
                    }
                  }}
                />
              ))}
            </div>
            
            <button 
              type="submit" 
              className={`primary-btn ${otp.every(d => d !== '') ? 'active' : ''}`}
              disabled={!otp.every(d => d !== '')}
            >
              Verify & Enter Vault
            </button>

            <button type="button" className="text-btn body-small" onClick={() => setStep('phone')}>
              Change Number
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
