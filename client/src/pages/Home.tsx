import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, CircleHelp, ListChecks, Plus, Sparkles, Trash2 } from "lucide-react";
import { toast } from "sonner";

type Filter = "all" | "active" | "completed";
type Task = { id: number; title: string; completed: boolean; createdAt: string; accent: string };

const starterTasks: Task[] = [
  { id: 1, title: "Project ka outline finish karna", completed: true, createdAt: "Aaj", accent: "violet" },
  { id: 2, title: "Team ke saath stand-up attend karna", completed: false, createdAt: "Aaj", accent: "sky" },
  { id: 3, title: "15 minute walk ke liye nikalna", completed: false, createdAt: "Aaj", accent: "peach" },
];

const accentClasses: Record<string, string> = { violet: "task-dot-violet", sky: "task-dot-sky", peach: "task-dot-peach", mint: "task-dot-mint" };

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem("taskglow.tasks.v1");
      return saved ? JSON.parse(saved) : starterTasks;
    } catch { return starterTasks; }
  });
  const [filter, setFilter] = useState<Filter>("all");
  const [draft, setDraft] = useState("");

  useEffect(() => localStorage.setItem("taskglow.tasks.v1", JSON.stringify(tasks)), [tasks]);

  const completed = tasks.filter((task) => task.completed).length;
  const active = tasks.length - completed;
  const progress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  const visibleTasks = useMemo(() => tasks.filter((task) => filter === "all" || (filter === "active" ? !task.completed : task.completed)), [tasks, filter]);

  const addTask = () => {
    const title = draft.trim();
    if (!title) { toast.error("Pehle task ka naam likhiye"); return; }
    const accents = ["violet", "sky", "peach", "mint"];
    setTasks((current) => [{ id: Date.now(), title, completed: false, createdAt: "Abhi", accent: accents[current.length % accents.length] }, ...current]);
    setDraft("");
    toast.success("Task add ho gaya — you’ve got this!");
  };

  const toggleTask = (id: number) => setTasks((current) => current.map((task) => task.id === id ? { ...task, completed: !task.completed } : task));
  const deleteTask = (id: number) => { setTasks((current) => current.filter((task) => task.id !== id)); toast("Task remove kar diya"); };

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <div className="topbar">
        <div className="brand"><span className="brand-spark"><Sparkles size={17} /></span><span>task<span>glow</span></span></div>
        <button className="help-button" aria-label="Help"><CircleHelp size={18} /><span>Quick guide</span></button>
      </div>

      <section className="hero-copy">
        <div>
          <p className="eyebrow"><span className="eyebrow-dot" /> THURSDAY, 24 DECEMBER 2026</p>
          <h1>Aaj ka <em>focus.</em></h1>
          <p className="hero-subtitle">Chhote steps, big progress. Apna next move yahin se start karein.</p>
        </div>
        <div className="hero-note"><span>✦</span><div><strong>Bas ek kaam aur.</strong><small>Your momentum is glowing</small></div></div>
      </section>

      <section className="workspace">
        <aside className="progress-panel">
          <div className="panel-label"><span>YOUR PROGRESS</span><span className="spark-mini">✦</span></div>
          <div className="progress-ring-wrap">
            <svg className="progress-ring" viewBox="0 0 140 140" aria-label={`${progress}% complete`}><circle className="ring-track" cx="70" cy="70" r="57" /><circle className="ring-value" cx="70" cy="70" r="57" style={{ strokeDashoffset: 358 - (358 * progress) / 100 }} /></svg>
            <div className="ring-label"><strong>{progress}%</strong><span>complete</span></div><span className="orbit-dot" />
          </div>
          <div className="progress-message">{progress === 100 ? "All done! Kya feeling hai." : progress > 0 ? "Nice rhythm, keep going." : "Your first win is waiting."}</div>
          <div className="stat-list"><div><span className="stat-icon purple"><ListChecks size={15} /></span><span>Total tasks</span><strong>{tasks.length}</strong></div><div><span className="stat-icon blue"><ChevronDown size={15} /></span><span>Completed</span><strong>{completed}</strong></div><div><span className="stat-icon orange"><Sparkles size={15} /></span><span>Remaining</span><strong>{active}</strong></div></div>
          <div className="tip-card"><span>✦</span><p><strong>Small tip</strong><br />Break a big task into one tiny next step.</p></div>
        </aside>

        <section className="tasks-panel">
          <div className="tasks-heading"><div><p className="eyebrow">MY TASKS <span className="task-count">{active} active</span></p><h2>Make it happen.</h2></div><div className="date-chip"><span className="calendar-mark">24</span><span>Today</span></div></div>
          <form className="add-task" onSubmit={(event) => { event.preventDefault(); addTask(); }}><div className="input-icon"><Plus size={18} /></div><input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Aaj kya karna hai?" aria-label="Add a task" /><button type="submit">Add task <span>↗</span></button></form>
          <div className="filter-row" role="tablist" aria-label="Filter tasks">{(["all", "active", "completed"] as Filter[]).map((item) => <button key={item} className={filter === item ? "filter-pill selected" : "filter-pill"} onClick={() => setFilter(item)} role="tab" aria-selected={filter === item}>{item === "all" ? "All tasks" : item === "active" ? "Active" : "Completed"}<span>{item === "all" ? tasks.length : item === "active" ? active : completed}</span></button>)}</div>
          <div className="task-list"><AnimatePresence initial={false} mode="popLayout">{visibleTasks.length ? visibleTasks.map((task, index) => <motion.article layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -16, height: 0, marginBottom: 0 }} transition={{ delay: index * 0.04, duration: .28 }} className={task.completed ? "task-row completed" : "task-row"} key={task.id}><button className={task.completed ? "check-button checked" : "check-button"} onClick={() => toggleTask(task.id)} aria-label={task.completed ? "Mark incomplete" : "Mark complete"}>{task.completed && <Check size={15} strokeWidth={3} />}</button><span className={`task-dot ${accentClasses[task.accent]}`} /><div className="task-content"><p>{task.title}</p><small>{task.completed ? "Completed just now" : task.createdAt}</small></div><button className="delete-button" onClick={() => deleteTask(task.id)} aria-label="Delete task"><Trash2 size={16} /></button></motion.article>) : <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="empty-state"><div className="empty-icon"><Sparkles size={22} /></div><strong>{filter === "completed" ? "Abhi koi completed task nahi" : "List bilkul clear hai"}</strong><span>Upar se ek naya task add karke shuru karein.</span></motion.div>}</AnimatePresence></div>
          <div className="list-footer"><span><span className="live-dot" /> Saved automatically</span><span>{completed === tasks.length && tasks.length > 0 ? "Day complete ✦" : `${active} tasks left to go`}</span></div>
        </section>
      </section>
      <footer>Built for your everyday wins <span>•</span> taskglow</footer>
    </main>
  );
}
