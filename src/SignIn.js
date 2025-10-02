import React, { useState } from 'react';
import axios from 'axios';
import './SignIn.css';

const SignIn = () => {
  const [loginData, setLoginData] = useState({
    emailOrPhone: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      // Here we'll send the data to your backend API that connects to MongoDB
      const response = await axios.post(`${process.env.REACT_APP_API_URL}/api/signin`, {
        emailOrPhone: loginData.emailOrPhone,
        password: loginData.password
      });

      if (response.data.success) {
        setMessage('Sign in successful!');
        // You can redirect or handle successful login here
        console.log('User signed in:', response.data.user);
      } else {
        setMessage('Invalid credentials. Please try again.');
      }
    } catch (error) {
      console.error('Sign in error:', error);
      setMessage('Sign in failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="signin-container">
      <div className="signin-wrapper">
        <div className="signin-box">
          {/* Instagram-like logo */}
          <div className="logo">
            <h1>Instagram</h1>
          </div>

          {/* Sign in form */}
          <form onSubmit={handleSubmit} className="signin-form">
            <div className="input-group">
              <input
                type="text"
                name="emailOrPhone"
                placeholder="Phone number, username, or email"
                value={loginData.emailOrPhone}
                onChange={handleInputChange}
                required
                className="signin-input"
              />
            </div>

            <div className="input-group">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={loginData.password}
                onChange={handleInputChange}
                required
                className="signin-input"
              />
            </div>

            <button 
              type="submit" 
              className={`signin-button ${isLoading ? 'loading' : ''}`}
              disabled={isLoading || !loginData.emailOrPhone || !loginData.password}
            >
              {isLoading ? 'Signing In...' : 'Log In'}
            </button>

            {message && (
              <div className={`message ${message.includes('successful') ? 'success' : 'error'}`}>
                {message}
              </div>
            )}
          </form>

          {/* Forgot password link */}
          <div className="forgot-password">
            <a href="#forgot">Forgot password?</a>
          </div>
        </div>

        {/* Sign up suggestion */}
        <div className="signup-box">
          <p>Don't have an account? <a href="#signup">Sign up</a></p>
        </div>

        {/* App download section */}
        <div className="app-download">
          <p>Get the app.</p>
          <div className="download-buttons">
            <img src="https://static.cdninstagram.com/rsrc.php/v3/yz/r/c5Rp7Ym-Klz.png" alt="Download on App Store" />
            <img src="https://static.cdninstagram.com/rsrc.php/v3/yu/r/EHY6QnZYdNX.png" alt="Get it on Google Play" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;