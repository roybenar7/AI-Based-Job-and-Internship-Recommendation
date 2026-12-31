import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Compass, Eye, EyeOff } from 'lucide-react';

// Only the email is remembered. The password is never stored.
const KEY = 'cc_remembered_email';
const readEmail = () => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } };

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState(readEmail);
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [remember, setRemember] = useState(() => readEmail() !== '');
  const [errors, setErrors] = useState({});

  function handleSubmit(event) {
    event.preventDefault();
    const next = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = 'Enter a valid email, like name@college.edu.';
    if (password.length < 8) next.password = 'Password must be at least 8 characters.';
    setErrors(next);
    if (Object.keys(next).length) return;
    try {
      remember ? localStorage.setItem(KEY, email) : localStorage.removeItem(KEY);
    } catch { /* storage blocked: continue without remembering */ }
    // Demo only. Replace with authService.login() when the backend is ready.
    navigate('/dashboard');
  }

  return (
    <div className="auth">
      <section className="auth-side">
        <Compass size={56} />
        <h2>Career Compass</h2>
        <p>Find internships and jobs that fit your skills.</p>
      </section>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <h1>Welcome back</h1>
        <p className="note">Demo mode: your account is not checked yet.</p>

        <label htmlFor="email">Email</label>
        <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        {errors.email && <p className="error">{errors.email}</p>}

        <label htmlFor="password">Password</label>
        <div className="password">
          <input id="password" type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} />
          <button type="button" className="icon-btn" onClick={() => setShow(!show)} aria-label={show ? 'Hide password' : 'Show password'}>
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>
        {errors.password && <p className="error">{errors.password}</p>}

        <div className="row">
          <label className="check"><input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} /> Remember me</label>
          <Link to="/forgot-password">Forgot password?</Link>
        </div>
        <button className="btn" type="submit">Log in</button>
        <p>New here? <Link to="/register">Create account</Link></p>
      </form>
    </div>
  );
}
