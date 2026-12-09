import { useEffect, useMemo, useState } from "react";
import { Check, CheckCheck, ClipboardList, Plus, Trash2, Pencil, ListTodo } from "lucide-react";
import { taskApi } from "./api";

const blank = { title: "", description: "" };

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [filter, setFilter] = useState("All");
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function loadTasks() {
    setLoading(true);
    setError("");
    try {
      const result = await taskApi.list(filter);
      setTasks(result.data);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { loadTasks(); }, [filter]);

  const counts = useMemo(() => ({
    total: tasks.length,
    pending: tasks.filter(t => t.status === "Pending").length,
    completed: tasks.filter(t => t.status === "Completed").length
  }), [tasks]);

  function resetForm() {
    setTitle(""); setDescription(""); setEditing(null);
  }

  async function submit(e) {
    e.preventDefault();
    if (!title.trim()) { setError("Please enter a task title."); return; }
    setSaving(true); setError("");
    try {
      const data = { title: title.trim(), description: description.trim() };
      if (editing) await taskApi.update(editing._id, data);
      else await taskApi.create(data);
      resetForm();
      await loadTasks();
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }

  async function toggleTask(task) {
    try {
      await taskApi.update(task._id, { status: task.status === "Completed" ? "Pending" : "Completed" });
      await loadTasks();
    } catch (err) { setError(err.message); }
  }

  function editTask(task) {
    setEditing(task); setTitle(task.title); setDescription(task.description || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function deleteTask(task) {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try { await taskApi.remove(task._id); await loadTasks(); }
    catch (err) { setError(err.message); }
  }

  return <main className="page">
    <header className="top"><div className="brand"><span className="brand-icon"><ListTodo size={23}/></span><div><b>TaskMate</b><small>STUDENT TASK MANAGER</small></div></div><span className="tag">My workspace</span></header>
    <section className="hero"><div><p className="kicker">YOUR DAY, ORGANIZED</p><h1>Make today <span>count.</span></h1><p className="sub">A little progress each day adds up to big results.</p></div><div className="hero-art"><ClipboardList size={58}/><CheckCheck size={25}/></div></section>

    <section className="stats">
      <article><span>Total tasks</span><b>{counts.total}</b><small>In this view</small></article>
      <article><span>Pending</span><b>{counts.pending}</b><small>Still to do</small></article>
      <article><span>Completed</span><b>{counts.completed}</b><small>Great work!</small></article>
    </section>

    <section className="panel form-panel">
      <div className="section-title"><div><h2>{editing ? "Edit task" : "Add a new task"}</h2><p>Write down what you need to get done.</p></div><span className="plus-circle"><Plus size={18}/></span></div>
      <form onSubmit={submit}>
        <label>Task title<input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Complete Java assignment" maxLength="100"/></label>
        <label>Description <span className="optional">(optional)</span><textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Add a few details..." rows="2" maxLength="500"/></label>
        <div className="form-buttons">{editing && <button type="button" className="btn light" onClick={resetForm}>Cancel</button>}<button className="btn primary" disabled={saving}>{saving ? "Saving..." : editing ? "Save changes" : "Add task"} <Plus size={16}/></button></div>
      </form>
    </section>

    <section className="panel tasks-panel">
      <div className="section-title"><div><h2>My tasks</h2><p>Keep track of your daily progress.</p></div><span className="task-count">{tasks.length} tasks</span></div>
      <div className="filters">{["All","Pending","Completed"].map(f => <button key={f} className={filter === f ? "selected" : ""} onClick={() => setFilter(f)}>{f}</button>)}</div>
      {error && <div className="error">{error} <button onClick={loadTasks}>Retry</button></div>}
      {loading ? <p className="empty">Loading tasks...</p> : tasks.length === 0 ? <div className="empty"><span><ClipboardList size={25}/></span><b>No tasks here yet</b><p>Add a task above to get started.</p></div> :
        <div className="task-list">{tasks.map(task => <article className={`task ${task.status === "Completed" ? "done" : ""}`} key={task._id}>
          <button className="check" onClick={() => toggleTask(task)} aria-label="Toggle completed">{task.status === "Completed" ? <Check size={17}/> : null}</button>
          <div className="task-text"><b>{task.title}</b>{task.description && <p>{task.description}</p>}<small>{task.status}</small></div>
          <div className="task-actions"><button onClick={() => editTask(task)} title="Edit"><Pencil size={16}/></button><button onClick={() => deleteTask(task)} title="Delete"><Trash2 size={16}/></button></div>
        </article>)}</div>}
    </section>
    <footer>TaskMate <span>Small steps. Big progress.</span></footer>
  </main>;
}