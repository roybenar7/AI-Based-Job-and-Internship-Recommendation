import { useState } from 'react';
import Field from './Field.jsx';
import { loadProfile } from '../../services/profileService.js';

export default function ApplyForm({ item, applied, onApply }) {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');

  if (applied) return <p className="applied" role="status">Applied. See My applications.</p>;
  if (!open) return <button type="button" className="btn" onClick={() => setOpen(true)}>Apply</button>;

  const profile = loadProfile();
  function submit(e) {
    e.preventDefault();
    if (note.trim().length < 20) return setError('Write at least 20 characters.');
    if (!onApply(item)) setError('Could not save. Allow browser storage and try again.');
  }

  return (
    <form onSubmit={submit}>
      <p className="muted">Applying as {profile.name} ({profile.email}). Resume: {profile.resume || 'none selected'}. Demo only: nothing is sent.</p>
      <Field label="Why are you a good fit?" name={`note-${item.id}`} textarea value={note} error={error} onChange={(e) => setNote(e.target.value)} />
      <div className="actions">
        <button className="btn" type="submit">Submit application</button>
        <button type="button" className="btn secondary" onClick={() => setOpen(false)}>Cancel</button>
      </div>
    </form>
  );
}
