import React, { useState } from 'react';
import Layout from '../../components/Layout/Layout';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [answer, setAnswer] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('/api/v1/auth/forgot-password', {
        email,
        answer,
        newPassword,
      });

      if (res && res.data.success) {
        toast.success(res.data.message);
        navigate('/login');
      } else {
        toast.error(res.data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error('Something went wrong');
    }
  };

  return (
    <Layout title="Reset Password - Ecommerce App">
      <div
        className="d-flex justify-content-center align-items-center min-vh-100"
        style={{ backgroundImage: 'linear-gradient(to right, #0d6efd, #fd7e14)' }}
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-5">
              <div className="card shadow p-4 rounded-4 bg-white">
                <h3 className="text-center mb-4 text-primary">Reset Password</h3>
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email Address</label>
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your registered email"
                      required
                    />
                  </div>


                  <div className="mb-3">
                    <label htmlFor="answer" className="form-label">Security Question Answer</label>
                    <input
                      type="text"
                      className="form-control"
                      id="answer"
                      value={answer}
                      onChange={(e) => setAnswer(e.target.value)}
                      placeholder="What is your best friend's name?"
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label htmlFor="newPassword" className="form-label">New Password</label>
                    <input
                      type="password"
                      className="form-control"
                      id="newPassword"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter your new password"
                      required
                    />
                  </div>

                  <button type="submit" className="btn btn-success w-100">Reset Password</button>
                </form>

                <div className="text-center mt-3">
                  <small>
                    Remembered your password? <a href="/login">Login here</a>
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ForgotPassword;
