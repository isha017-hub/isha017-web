import { useState } from 'react';

const FIELDS = [
  ['rollNo', 'Roll number'], ['name', 'Full name'], ['email', 'Email', 'email'],
  ['phone', 'Phone (10 digits)', 'tel'], ['course', 'Course'], ['year', 'Year (1 to 4)', 'number'],
];

function validate(v) {
  const e = {};
  FIELDS.forEach(([key, label]) => { if (!String(v[key] ?? '').trim()) e[key] = `${label} is required`; });
  if (!e.name && v.name.trim().length < 2) e.name = 'Name needs at least 2 letters';
  if (!e.email && !/^\S+@\S+\.\S+$/.test(v.email.trim())) e.email = 'Enter a valid email';
  if (!e.phone && !/^\d{10}$/.test(v.phone.trim())) e.phone = 'Phone must be 10 digits';
  if (!e.year && !['1', '2', '3', '4'].includes(String(v.year))) e.year = 'Year must be 1 to 4';
  return e;
}

export default function StudentForm({ student, onSave, onCancel }) {
  const [values, setValues] = useState(student || {});
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;
    setSaving(true);
    await onSave(values);
    setSaving(false);
  }

  return (
    <form className="panel form" onSubmit={submit} noValidate>
      {FIELDS.map(([key, label, type = 'text']) => (
        <label key={key}>
          {label}
          <input type={type} value={values[key] ?? ''} aria-invalid={!!errors[key]}
            onChange={(e) => setValues({ ...values, [key]: e.target.value })} />
          {errors[key] && <small>{errors[key]}</small>}
        </label>
      ))}
      <div className="actions">
        <button disabled={saving}>{saving ? 'Saving…' : student ? 'Save changes' : 'Add student'}</button>
        <button type="button" className="ghost" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
