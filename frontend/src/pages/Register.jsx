import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import Field from '../components/forms/Field.jsx';
import { isEmail, isPhone } from '../components/forms/validators.js';

const fields = [
  { name: 'name', label: 'Full name', autoComplete: 'name' },
  { name: 'email', label: 'Email address', type: 'email', autoComplete: 'email' },
  { name: 'phone', label: 'Phone number', type: 'tel', autoComplete: 'tel' },
  { name: 'password', label: 'Password', type: 'password', autoComplete: 'new-password' },
  { name: 'confirm', label: 'Confirm password', type: 'password', autoComplete: 'new-password' },
  { name: 'college', label: 'College name' },
  { name: 'course', label: 'Course' },
  { name: 'year', label: 'Year of study', options: ['First year', 'Second year', 'Third year', 'Final year'] },
];
const empty = { ...Object.fromEntries(fields.map((f) => [f.name, ''])), terms: false };

export default function Register() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  function update(event) {
    const { name, type, value, checked } = event.target;
    setValues({ ...values, [name]: type === 'checkbox' ? checked : value });
    setDone(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    const next = {};
    fields.forEach(({ name, label }) => { if (!values[name].trim()) next[name] = `${label} is required.`; });
    if (values.email && !isEmail(values.email)) next.email = 'Enter a valid email address.';
    if (values.phone && !isPhone(values.phone)) next.phone = 'Enter 10 to 13 digits.';
    if (values.password && !/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(values.password)) next.password = 'Use 8 or more characters with a letter and a number.';
    if (values.confirm && values.confirm !== values.password) next.confirm = 'Passwords do not match.';
    if (!values.terms) next.terms = 'Accept the terms to continue.';
    setErrors(next);
    if (Object.keys(next).length) return;
    // Demo only: nothing is sent or stored. Later: authService.register()
    setValues(empty);
    setDone(true);
  }

  return (
    <div className="auth">
      <section className="auth-side">
        <Compass size={56} />
        <h2>Career Compass</h2>
        <p>Start your search for the right internship.</p>
      </section>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <h1>Create account</h1>
        {fields.map((f) => <Field key={f.name} {...f} value={values[f.name]} error={errors[f.name]} onChange={update} />)}
        <label><input type="checkbox" name="terms" checked={values.terms} onChange={update} /> I accept the demo project’s terms of use</label>
        {errors.terms && <p className="error">{errors.terms}</p>}
        <button className="btn" type="submit">Create account</button>
        {done && <p className="note" role="status">Your details passed the checks. This is a demo, so no account was created.</p>}
        <p>Already registered? <Link to="/login">Log in</Link></p>
      </form>
    </div>
  );
}
