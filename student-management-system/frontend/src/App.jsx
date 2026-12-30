import { useCallback, useEffect, useState } from 'react';
import { api } from './api.js';
import StudentForm from './StudentForm.jsx';

export default function App() {
  const [page, setPage] = useState('Dashboard');
  const [students, setStudents] = useState([]);
  const [editing, setEditing] = useState(null);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState(null);

  const load = useCallback(async () => {
    try {
      setStudents(await api(''));
      setNotice((n) => (n?.error ? null : n));
    } catch (e) {
      setNotice({ error: true, text: e.message });
    }
    setLoading(false);
  }, []);
  useEffect(() => { load(); }, [load]);

  function go(next, student = null) {
    setEditing(student);
    setNotice(null);
    setPage(next);
  }

  async function save(values) {
    try {
      await api(editing ? `/${editing._id}` : '', editing ? 'PUT' : 'POST', values);
      await load();
      go('Students');
      setNotice({ text: editing ? 'Changes saved' : 'Student added' });
    } catch (e) {
      setNotice({ error: true, text: e.message });
    }
  }

  async function remove(s) {
    if (!window.confirm(`Delete ${s.name} (${s.rollNo})?`)) return;
    try {
      await api(`/${s._id}`, 'DELETE');
      await load();
      setNotice({ text: 'Student deleted' });
    } catch (e) {
      setNotice({ error: true, text: e.message });
    }
  }

  const q = query.trim().toLowerCase();
  const shown = page === 'Students'
    ? students.filter((s) => s.name.toLowerCase().includes(q) || s.rollNo.toLowerCase().includes(q))
    : students.slice(0, 5);
  const courses = new Set(students.map((s) => s.course.toLowerCase())).size;

  return (
    <div className="layout">
      <nav>
        <strong>Student Register</strong>
        {['Dashboard', 'Students', 'Add student'].map((p) => (
          <button key={p} className={page === p ? 'active' : ''} onClick={() => go(p)}>{p}</button>
        ))}
      </nav>
      <main>
        <h1>{page}</h1>
        {notice && <p role="status" className={notice.error ? 'notice error' : 'notice'}>{notice.text}</p>}

        {(page === 'Add student' || page === 'Edit student') ? (
          <StudentForm key={editing?._id || 'new'} student={editing} onSave={save} onCancel={() => go('Students')} />
        ) : (
          <>
            {page === 'Dashboard' && (
              <>
                <dl className="stats">
                  <div><dt>Total students</dt><dd>{students.length}</dd></div>
                  <div><dt>Courses</dt><dd>{courses}</dd></div>
                  {[1, 2, 3, 4].map((y) => (
                    <div key={y}><dt>Year {y}</dt><dd>{students.filter((s) => s.year === y).length}</dd></div>
                  ))}
                </dl>
                <h2>Recently added</h2>
              </>
            )}
            {page === 'Students' && (
              <input className="search" type="search" aria-label="Search students"
                placeholder="Search by name or roll number" value={query} onChange={(e) => setQuery(e.target.value)} />
            )}
            <div className="panel scroll">
              {loading ? <p>Loading students…</p> : !shown.length ? (
                <p>{students.length ? 'No student matches your search.' : 'No students yet. Choose “Add student” to create the first record.'}</p>
              ) : (
                <table>
                  <thead><tr>{['Roll no', 'Name', 'Email', 'Phone', 'Course', 'Year', 'Actions'].map((h) => <th key={h}>{h}</th>)}</tr></thead>
                  <tbody>
                    {shown.map((s) => (
                      <tr key={s._id}>
                        <td>{s.rollNo}</td><td>{s.name}</td><td>{s.email}</td><td>{s.phone}</td><td>{s.course}</td><td>{s.year}</td>
                        <td className="actions">
                          <button className="ghost" onClick={() => go('Edit student', s)}>Edit</button>
                          <button className="danger" onClick={() => remove(s)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
