import { useState } from 'react';
import Field from '../components/forms/Field.jsx';
import { isEmail, isPhone } from '../components/forms/validators.js';
import { loadProfile, saveProfile } from '../services/profileService.js';

// [key, label] pairs. Add a line here to add a field.
const sections = {
  'Personal information': [['name', 'Name'], ['email', 'Email'], ['phone', 'Phone number'], ['location', 'Location']],
  'Education': [['college', 'College name'], ['degree', 'Degree'], ['department', 'Department'], ['year', 'Year of study'], ['gradYear', 'Graduation year']],
  'Skills': [['languages', 'Programming languages'], ['frontend', 'Frontend skills'], ['backend', 'Backend skills'], ['database', 'Database skills'], ['otherSkills', 'Other skills']],
  'Career interests': [['role', 'Preferred job role'], ['industry', 'Preferred industry'], ['preferredLocation', 'Preferred location']],
  'Projects and experience': [['projects', 'Projects'], ['experience', 'Experience']],
};

export default function Profile() {
  const [saved, setSaved] = useState(loadProfile);
  const [draft, setDraft] = useState(saved);
  const [editing, setEditing] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');

  const update = (e) => setDraft({ ...draft, [e.target.name]: e.target.value });

  function chooseResume(e) {
    const file = e.target.files[0];
    if (!file) return;
    if (!/\.(pdf|docx?)$/i.test(file.name) || file.size > 2 * 1024 * 1024) {
      setErrors({ ...errors, resume: 'Choose a PDF or Word file under 2 MB.' });
      e.target.value = '';
      return;
    }
    setErrors({ ...errors, resume: '' });
    setDraft({ ...draft, resume: file.name });
  }

  function save(e) {
    e.preventDefault();
    const next = {};
    if (!draft.name.trim()) next.name = 'Name is required.';
    if (!isEmail(draft.email)) next.email = 'Enter a valid email address.';
    if (!isPhone(draft.phone)) next.phone = 'Enter 10 to 13 digits.';
    if (!/^20\d{2}$/.test(draft.gradYear)) next.gradYear = 'Enter a year like 2027.';
    setErrors(next);
    if (Object.keys(next).length) return setMessage('Fix the highlighted fields.');
    if (!saveProfile(draft)) return setMessage('Could not save. Allow browser storage and try again.');
    setSaved(draft);
    setEditing(false);
    setMessage('Profile saved in this browser.');
  }

  function cancel() {
    setDraft(saved);
    setErrors({});
    setMessage('');
    setEditing(false);
  }

  return (
    <form onSubmit={save} noValidate>
      <h1>Student profile</h1>
      <div className="actions">
        <button type="button" className="btn" disabled={editing} onClick={() => { setEditing(true); setMessage(''); }}>Edit profile</button>
        <button type="submit" className="btn" disabled={!editing}>Save changes</button>
        {editing && <button type="button" className="btn secondary" onClick={cancel}>Cancel</button>}
      </div>
      <p role="status">{message}</p>

      {Object.entries(sections).map(([title, fields]) => (
        <fieldset key={title} className="card" disabled={!editing}>
          <legend>{title}</legend>
          <div className="grid">
            {fields.map(([key, label]) => (
              <Field key={key} name={key} label={label} value={draft[key]} error={errors[key]} onChange={update}
                textarea={key === 'projects' || key === 'experience'} />
            ))}
          </div>
        </fieldset>
      ))}

      <fieldset className="card" disabled={!editing}>
        <legend>Resume</legend>
        <Field label="Select a resume" name="resume-file" type="file" accept=".pdf,.doc,.docx" error={errors.resume} onChange={chooseResume} />
        <p className="muted">Selected: {draft.resume || 'none'}. Only the file name is saved. Nothing is uploaded.</p>
      </fieldset>
    </form>
  );
}
