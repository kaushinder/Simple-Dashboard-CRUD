import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { loginUser, clearError } from '../store/slices/authSlice';
import '../components/auth/Auth.css';

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, token } = useSelector((state) => state.auth);

  const [form, setForm] = useState({ username: '', password: '' });
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (token) navigate('/products');
    return () => dispatch(clearError());
  }, [token, navigate, dispatch]);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ username: true, password: true });
    if (!form.username.trim() || !form.password.trim()) return;
    dispatch(loginUser({ username: form.username, password: form.password }));
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">⚡</div>
          <h1>Welcome back</h1>
          <p>Sign in to your account to continue</p>
        </div>

        {error && (
          <div className="auth-alert error">
            <span>⚠</span> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form" noValidate>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your username"
              className={touched.username && !form.username.trim() ? 'input-error' : ''}
              autoComplete="username"
            />
            {touched.username && !form.username.trim() && (
              <span className="field-error">Username is required</span>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your password"
              className={touched.password && !form.password.trim() ? 'input-error' : ''}
              autoComplete="current-password"
            />
            {touched.password && !form.password.trim() && (
              <span className="field-error">Password is required</span>
            )}
          </div>

          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? <span className="btn-spinner" /> : 'Sign In'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Don&apos;t have an account?{' '}
            <Link to="/register">Create one</Link>
          </p>
          <p className="hint">
            Demo: username <strong>emilys</strong> / password <strong>emilyspass</strong>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;