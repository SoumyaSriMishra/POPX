import React from 'react';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <PageWrapper>
      <div className="page-container" style={{ justifyContent: 'flex-end', padding: '0 24px 48px 24px', height: '100%' }}>
        <div>
          <h1 className="heading-large" style={{ marginBottom: '12px' }}>
            Welcome to PopX
          </h1>
          <p className="subtext-regular" style={{ marginBottom: '32px' }}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
          <button 
            className="btn-primary" 
            style={{ marginBottom: '12px' }}
            onClick={() => navigate('/signup')}
          >
            Create Account
          </button>
          <button 
            className="btn-secondary"
            onClick={() => navigate('/login')}
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </PageWrapper>
  );
};

export default LandingPage;
