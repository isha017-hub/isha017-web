import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const API = 'http://localhost:5000/api/students';
function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', course: '' });
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState('');
  async function load() {
    try { const r = await fetch(API); setStudents(await r.json()); }
    catch { setMessage('Could not connect to API. Start the backend first.'); }
  }
  useEffect(() => { load(); }, []);
  async function submit(e) {
    e.preventDefault();
    const url = editing ? `${API}/${editing}` : API;
    const r = await fetch(url, { method: editing ? 'PUT' : 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(form) });
    const data = await r.json();
    if (!r.ok) return setMessage(data.message || 'Request failed');
    setForm({ name:'', email:'', course:'' }); setEditing(null); setMessage('Saved successfully'); load();
  }
  async function remove(id) {
    if (!window.confirm('Delete this student?')) return;
    await fetch(`${API}/${id}`, { method:'DELETE' }); load();
  }
  function edit(s) { setEditing(s._id); setForm({ name:s.name, email:s.email, course:s.course }); }
  return <main><h1>Student Management System</h1><p className="sub">Manage student records</p>
    <form onSubmit={submit}><input placeholder="Student name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} required/>
    <input type="email" placeholder="Email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} required/>
    <input placeholder="Course" value={form.course} onChange={e=>setForm({...form,course:e.target.value})} required/>
    <button>{editing ? 'Update Student' : 'Add Student'}</button>{editing && <button type="button" className="muted" onClick={()=>{setEditing(null);setForm({name:'',email:'',course:''})}}>Cancel</button>}</form>
    <p>{message}</p><h2>Student Records</h2><section>{students.map(s=><article key={s._id}><div><b>{s.name}</b><p>{s.email} · {s.course}</p></div><div><button onClick={()=>edit(s)}>Edit</button><button className="danger" onClick={()=>remove(s._id)}>Delete</button></div></article>)}</section>
  </main>;
}
createRoot(document.getElementById('root')).render(<App/>);
