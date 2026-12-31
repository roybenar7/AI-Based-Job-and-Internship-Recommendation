import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import Field from '../components/forms/Field.jsx';
import { isEmail } from '../components/forms/validators.js';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    const valid = isEmail(email);
    setError(valid ? '' : 'Enter a valid email address.');
    setSent(valid); // Demo only. Later: authService.requestPasswordReset(email)
  }

  return (
    <div className="auth">
      <section className="auth-side">
        <Compass size={56} />
        <h2>Career Compass</h2>
        <p>Get back into your account.</p>
      </section>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <h1>Reset password</h1>
        <Field label="Email address" name="email" type="email" value={email} error={error}
          onChange={(e) => { setEmail(e.target.value); setSent(false); }} />
        <button className="btn" type="submit">Send reset link</button>
        {sent && <p className="note" role="status">Demo only: no email was sent to {email}.</p>}
        <p><Link to="/login">Back to log in</Link></p>
      </form>
    </div>
  );
}
