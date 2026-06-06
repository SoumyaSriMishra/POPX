import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import PageWrapper from '../components/PageWrapper';
import avatarImg from '../assets/Ellipse 114.png';

const ProfilePage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    fullName: 'Marry Doe',
    email: 'Marry@Gmail.Com',
    password: 'password123'
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ fullName: '', email: '' });
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Helper function to capitalize words to Title Case
  const toTitleCase = (str) => {
    if (!str) return '';
    return str
      .split(/([\s@\.]+)/)
      .map(word => {
        if (!word) return '';
        if (/^[\s@\.]+$/.test(word)) return word;
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
      })
      .join('');
  };

  useEffect(() => {
    const savedUser = sessionStorage.getItem('popx_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        if (parsed.fullName && parsed.email) {
          setUser({
            fullName: toTitleCase(parsed.fullName),
            email: toTitleCase(parsed.email),
            password: parsed.password || 'password123'
          });
        }
      } catch (e) {
        console.error('Error parsing stored user', e);
      }
    }

    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
      setIsDarkMode(true);
      document.body.setAttribute('data-theme', 'dark');
    }
  }, []);

  const toggleDarkMode = () => {
    if (isDarkMode) {
      setIsDarkMode(false);
      document.body.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    } else {
      setIsDarkMode(true);
      document.body.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
  };

  const handleEditClick = () => {
    setEditForm({ fullName: user.fullName, email: user.email });
    setIsEditing(true);
  };

  const handleSaveClick = () => {
    const updatedUser = {
      ...user,
      fullName: toTitleCase(editForm.fullName),
      email: toTitleCase(editForm.email)
    };
    setUser(updatedUser);
    sessionStorage.setItem('popx_user', JSON.stringify(updatedUser));
    setIsEditing(false);
    toast.success('Profile updated successfully!');
  };

  const handleLogout = () => {
    sessionStorage.removeItem('popx_user');
    toast.success('Logged out successfully!');
    navigate('/', { replace: true });
  };

  const rawBio = "Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam";
  const bioText = toTitleCase(rawBio);

  return (
    <PageWrapper>
      <div className="page-container" style={{
        position: 'relative',
        width: '375px',
        height: '812px',
        background: 'var(--bg-light)',
        opacity: 1,
        overflow: 'hidden'
      }}>

        {/* ── White Header Bar ── */}
        <div style={{
          position: 'absolute',
          top: '0px',
          left: '0px',
          width: '375px',
          height: '68px',
          background: 'var(--bg-white)',
          boxShadow: '0px 3px 6px #00000007',
          opacity: 1,
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 15px'
        }}>
          <h2 style={{
            position: 'absolute',
            top: '27px',
            left: '15px',
            width: '146px',
            height: '22px',
            textAlign: 'left',
            font: 'normal normal normal 18px/21px Rubik',
            letterSpacing: '0px',
            color: 'var(--text-dark)',
            textTransform: 'capitalize',
            opacity: 1,
            margin: 0,
            padding: 0,
            whiteSpace: 'nowrap'
          }}>
            Account Settings
          </h2>

          <div style={{ position: 'absolute', top: '24px', right: '15px' }}>
            <div 
              onClick={() => setMenuOpen(!menuOpen)}
              style={{ cursor: 'pointer', color: '#CBCBCB', padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              {/* Three vertical dots icon */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="5" r="1"></circle>
                <circle cx="12" cy="12" r="1"></circle>
                <circle cx="12" cy="19" r="1"></circle>
              </svg>
            </div>
            
            {menuOpen && (
              <div style={{
                position: 'absolute',
                top: '100%',
                right: '0',
                marginTop: '8px',
                background: 'var(--bg-white)',
                border: '1px solid var(--border-color)',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                display: 'flex',
                flexDirection: 'column',
                minWidth: '150px',
                zIndex: 20
              }}>
                <div 
                  onClick={() => { toggleDarkMode(); setMenuOpen(false); }}
                  style={{ padding: '12px 16px', cursor: 'pointer', borderBottom: '1px solid var(--border-color)', color: 'var(--text-dark)' }}
                >
                  Mode: {isDarkMode ? 'Dark' : 'Light'}
                </div>
                {isEditing ? (
                  <div 
                    onClick={() => { handleSaveClick(); setMenuOpen(false); }}
                    style={{ padding: '12px 16px', cursor: 'pointer', borderBottom: '1px solid var(--border-color)', color: 'var(--primary-color)', fontWeight: 'bold' }}
                  >
                    Save
                  </div>
                ) : (
                  <div 
                    onClick={() => { handleEditClick(); setMenuOpen(false); }}
                    style={{ padding: '12px 16px', cursor: 'pointer', borderBottom: '1px solid var(--border-color)', color: 'var(--text-dark)' }}
                  >
                    Edit
                  </div>
                )}
                <div 
                  onClick={() => { handleLogout(); setMenuOpen(false); }}
                  style={{ padding: '12px 16px', cursor: 'pointer', color: 'var(--error-color)' }}
                >
                  Log out
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Avatar with Camera Badge ── */}
        <div style={{
          position: 'absolute',
          top: '86px',
          left: '20px',
          width: '72px',
          height: '72px'
        }}>
          <img
            src={avatarImg}
            alt="User Avatar"
            style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              objectFit: 'cover'
            }}
          />
          {/* Camera Badge */}
          <div style={{
            position: 'absolute',
            bottom: '0',
            right: '0',
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            backgroundColor: '#6C25FF',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.15)'
          }}>
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
          </div>
        </div>

        {/* ── Name ── */}
        {isEditing ? (
          <input
            value={editForm.fullName}
            onChange={e => setEditForm({ ...editForm, fullName: e.target.value })}
            style={{
              position: 'absolute',
              top: '95px',
              left: '116px',
              width: '200px',
              font: 'normal normal 500 15px/19px Rubik',
              color: 'var(--text-dark)',
              background: 'var(--bg-white)',
              border: '1px solid var(--border-color)',
              borderRadius: '4px',
              padding: '2px 4px'
            }}
          />
        ) : (
          <span style={{
            position: 'absolute',
            top: '98px',
            left: '116px',
            width: '200px',
            height: '18px',
            textAlign: 'left',
            font: 'normal normal 500 15px/19px Rubik',
            letterSpacing: '0px',
            color: 'var(--text-dark)',
            textTransform: 'capitalize',
            opacity: 1,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}>
            {user.fullName}
          </span>
        )}

        {/* ── Email ── */}
        {isEditing ? (
          <input
            value={editForm.email}
            onChange={e => setEditForm({ ...editForm, email: e.target.value })}
            style={{
              position: 'absolute',
              top: '120px',
              left: '116px',
              width: '200px',
              font: 'normal normal normal 14px/19px Rubik',
              color: 'var(--text-dark)',
              background: 'var(--bg-white)',
              border: '1px solid var(--border-color)',
              borderRadius: '4px',
              padding: '2px 4px'
            }}
          />
        ) : (
          <span style={{
            position: 'absolute',
            top: '122px',
            left: '116px',
            width: '200px',
            height: '17px',
            textAlign: 'left',
            font: 'normal normal normal 14px/19px Rubik',
            letterSpacing: '0px',
            color: 'var(--text-dark)',
            opacity: 1,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}>
            {user.email}
          </span>
        )}

        {/* ── Bio Text ── */}
        <p style={{
          position: 'absolute',
          top: '204px',
          left: '20px',
          width: '337px',
          height: '63px',
          textAlign: 'left',
          font: 'normal normal normal 14px/22px Rubik',
          letterSpacing: '0px',
          color: 'var(--text-dark)',
          textTransform: 'capitalize',
          opacity: 1,
          margin: 0,
          padding: 0
        }}>
          {bioText}
        </p>

        {/* ── Dashed Divider ── */}
        <div style={{
          position: 'absolute',
          top: '287px',
          left: '0px',
          width: '375px',
          height: '0px',
          border: '1px dashed var(--border-color)',
          opacity: 1
        }} />

      </div>
    </PageWrapper>
  );
};

export default ProfilePage;
