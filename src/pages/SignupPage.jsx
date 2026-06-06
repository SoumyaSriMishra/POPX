import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import PageWrapper from '../components/PageWrapper';

const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes' // Default is 'yes'
  });
  const [error, setError] = useState('');
  const [passwordFocused, setPasswordFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Password strength rules
  const pwdRules = {
    length:   (v) => v.length >= 8,
    upper:    (v) => /[A-Z]/.test(v),
    lower:    (v) => /[a-z]/.test(v),
    special:  (v) => /[!@#$%^&*()\-_=+\[\]{};:'",.<>?/\\|`~]/.test(v),
  };
  const pwdLabels = {
    length:  'At least 8 characters',
    upper:   'One uppercase letter (A–Z)',
    lower:   'One lowercase letter (a–z)',
    special: 'One special character (!@#$…)',
  };
  const getPwdStrength = (v) => Object.values(pwdRules).filter(fn => fn(v)).length;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { fullName, phone, email, password } = formData;

    if (!fullName || !phone || !email || !password) {
      toast.error('Please fill in all required fields.');
      return;
    }

    // Password strength check before submit
    const strength = getPwdStrength(password);
    if (strength < 4) {
      toast.error('Please choose a stronger password that meets all requirements.');
      return;
    }

    // Email must be a valid Gmail address
    const emailRegex = /^[^\s@]+@gmail\.com$/i;
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid Gmail address (e.g. name@gmail.com).');
      return;
    }

    // Save signup details temporarily in sessionStorage (cleared when tab/browser closes)
    sessionStorage.setItem('popx_user', JSON.stringify({
      fullName,
      email,
      password
    }));

    toast.success('Account created successfully!');
    navigate('/profile');
  };

  return (
    <PageWrapper>
      <div className="page-container" style={{ position: 'relative', height: '100%' }}>
      <div className="scrollable-content" style={{ padding: '40px 24px 100px 24px', height: '100%' }}>
        <h1 className="heading-large" style={{ marginBottom: '32px' }}>
          Create your PopX account
        </h1>

        <form id="signup-form" onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="input-group">
            <input
              type="text"
              id="fullName"
              name="fullName"
              className="floating-input"
              placeholder=" "
              value={formData.fullName}
              onChange={handleChange}
            />
            <label htmlFor="fullName" className="floating-label">
              Full Name<span className="required-star">*</span>
            </label>
          </div>

          {/* Phone number */}
          <div className="input-group">
            <input
              type="text"
              id="phone"
              name="phone"
              className="floating-input"
              placeholder=" "
              value={formData.phone}
              onChange={handleChange}
            />
            <label htmlFor="phone" className="floating-label">
              Phone number<span className="required-star">*</span>
            </label>
          </div>

          {/* Email address */}
          <div className="input-group">
            <input
              type="text"
              id="email"
              name="email"
              className="floating-input"
              placeholder=" "
              value={formData.email}
              onChange={handleChange}
            />
            <label htmlFor="email" className="floating-label">
              Email address<span className="required-star">*</span>
            </label>
          </div>

          {/* Password */}
          <div className="input-group" style={{ marginBottom: formData.password ? '8px' : '16px', position: 'relative' }}>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              className="floating-input"
              placeholder=" "
              value={formData.password}
              onChange={handleChange}
              onFocus={() => setPasswordFocused(true)}
              onBlur={() => setPasswordFocused(false)}
              style={{ paddingRight: '40px' }}
            />
            <label htmlFor="password" className="floating-label">
              Password<span className="required-star">*</span>
            </label>
            <div 
              onMouseDown={(e) => { e.preventDefault(); setShowPassword(!showPassword); }}
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                cursor: 'pointer',
                color: 'var(--text-muted)'
              }}
            >
              {showPassword ? (
                // Eye Off Icon
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                  <line x1="1" y1="1" x2="23" y2="23"></line>
                </svg>
              ) : (
                // Eye Icon
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              )}
            </div>
          </div>

          {/* Password Strength Indicator */}
          {(passwordFocused || formData.password) && (
            <div style={{ marginBottom: '16px' }}>
              {/* Strength bar (4 segments) */}
              <div style={{ display: 'flex', gap: '4px', marginBottom: '8px' }}>
                {[0,1,2,3].map(i => {
                  const strength = getPwdStrength(formData.password);
                  const colors = ['#DD4A3D','#FF8C00','#F5C518','#28a745'];
                  const filled = i < strength;
                  return (
                    <div key={i} style={{
                      flex: 1,
                      height: '4px',
                      borderRadius: '2px',
                      backgroundColor: filled ? colors[strength - 1] : '#E0E0E0',
                      transition: 'background-color 0.3s ease'
                    }} />
                  );
                })}
              </div>
              {/* Rule checklist */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {Object.entries(pwdRules).map(([key, fn]) => {
                  const passed = fn(formData.password);
                  return (
                    <div key={key} style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '12px',
                      color: passed ? '#28a745' : '#919191',
                      transition: 'color 0.2s ease'
                    }}>
                      <span style={{
                        width: '14px',
                        height: '14px',
                        borderRadius: '50%',
                        background: passed ? '#28a745' : '#E0E0E0',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transition: 'background 0.2s ease'
                      }}>
                        {passed && (
                          <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                            <path d="M1 4L3 6L7 2" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                        )}
                      </span>
                      {pwdLabels[key]}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Company name */}
          <div className="input-group">
            <input
              type="text"
              id="company"
              name="company"
              className="floating-input"
              placeholder=" "
              value={formData.company}
              onChange={handleChange}
            />
            <label htmlFor="company" className="floating-label">
              Company name
            </label>
          </div>

          {/* Radio Group Agency */}
          <div className="radio-section">
            <span className="radio-label-main">
              Are you an Agency?<span className="required-star" style={{ color: 'var(--error-color)', marginLeft: '2px' }}>*</span>
            </span>
            <div className="radio-group">
              <label className="radio-option">
                Yes
                <input
                  type="radio"
                  name="isAgency"
                  value="yes"
                  checked={formData.isAgency === 'yes'}
                  onChange={handleChange}
                />
                <span className="radio-checkmark"></span>
              </label>
              <label className="radio-option">
                No
                <input
                  type="radio"
                  name="isAgency"
                  value="no"
                  checked={formData.isAgency === 'no'}
                  onChange={handleChange}
                />
                <span className="radio-checkmark"></span>
              </label>
            </div>
          </div>

        </form>
      </div>

      {/* Submit button absolutely positioned */}
      <button 
        type="submit" 
        form="signup-form"
        className="btn-primary" 
        style={{
          position: 'absolute',
          top: '736px',
          left: '20px',
          width: '335px',
          height: '46px',
          background: '#6C25FF',
          borderRadius: '6px',
          opacity: 1
        }}
      >
        Create Account
      </button>
      </div>
    </PageWrapper>
  );
};

export default SignupPage;
