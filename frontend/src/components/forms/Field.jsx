// One labelled input, dropdown (pass options) or text area (pass textarea).
export default function Field({ label, name, error, options, textarea, ...props }) {
  const Tag = options ? 'select' : textarea ? 'textarea' : 'input';
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <Tag id={name} name={name} aria-invalid={Boolean(error)} {...props}>
        {options && ['', ...options].map((o) => <option key={o} value={o}>{o || 'Select'}</option>)}
      </Tag>
      {error && <p className="error">{error}</p>}
    </div>
  );
}
