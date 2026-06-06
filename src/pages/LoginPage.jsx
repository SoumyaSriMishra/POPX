import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import PageWrapper from '../components/PageWrapper';

// Default built-in account (Marry Doe's pre-seeded account)
const DEFAULT_EMAIL = 'marry@gmail.com';
const DEFAULT_PASSWORD = 'Marry@123';

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error('Please fill in all fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@gmail\.com$/i;
    if (!emailRegex.test(email)) {
      toast.error('Please enter a valid Gmail address (e.g. name@gmail.com).');
      return;
    }

    // Check if there's a newly registered user in sessionStorage (temporary, tab-only)
    const savedUser = sessionStorage.getItem('popx_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        // If the email matches the registered user's email
        if (email.trim().toLowerCase() === parsed.email.trim().toLowerCase()) {
          if (password === parsed.password) {
            toast.success('Login successful!');
            navigate('/profile');
            return;
          } else {
            toast.error('Incorrect password. Please try again.');
            return;
          }
        }
      } catch (err) {
        console.error('Error reading session user', err);
      }
    }

    // Fall back to default built-in account: Marry Doe
    if (email.trim().toLowerCase() === DEFAULT_EMAIL && password === DEFAULT_PASSWORD) {
      toast.success('Login successful!');
      navigate('/profile');
    } else {
      toast.error('Invalid email or password. Please try again.');
    }
  };

  const isFormFilled = email.trim() !== '' && password.trim() !== '';

  return (
    <PageWrapper>
      <div className="page-container scrollable-content">
        <h1 className="heading-large" style={{ marginTop: '16px', marginBottom: '12px' }}>
          Signin to your PopX account
        </h1>
        <p className="subtext-regular" style={{ marginBottom: '32px' }}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>

        <form onSubmit={handleLogin}>
          {/* Email Field */}
          <div className="input-group">
            <input
              type="text"
              id="login-email"
              className="floating-input"
              placeholder=" "
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <label htmlFor="login-email" className="floating-label">
              Email Address
            </label>
          </div>

          {/* Password Field */}
          <div className="input-group margin-large" style={{ position: 'relative' }}>
            <input
              type={showPassword ? 'text' : 'password'}
              id="login-password"
              className="floating-input"
              placeholder=" "
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              style={{ paddingRight: '40px', WebkitAppearance: 'none', MozAppearance: 'none' }}
            />
            <label htmlFor="login-password" className="floating-label">
              Password
            </label>
            <div 
              onClick={() => setShowPassword(!showPassword)}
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

          {/* Login Button */}
          <button
            type="submit"
            className={isFormFilled ? 'btn-primary' : 'btn-disabled'}
            disabled={!isFormFilled}
          >
            Login
          </button>
        </form>
      </div>
    </PageWrapper>
  );
};

export default LoginPage;
