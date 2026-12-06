import { useState, useEffect } from "react";
import { Plus, Trash } from "lucide-react";

function Task({ id, task, completed, handleCheckTask, handleDeleteTask}) {
  return (
    <div className="group flex items-center justify-between gap-2 py-1 pr-2">
    <div className="flex items-center gap-2.5 min-w-0">
        <input
        type="checkbox"
        className="accent-cyan-400 w-4 h-4 shrink-0 cursor-pointer"
        onChange={() => handleCheckTask(id)}
        checked={completed}
        />
        <span
        className={`text-sm truncate ${
            completed ? "line-through text-slate-500" : "text-slate-100"
        }`}
        >
        {task}
        </span>
    </div>

    <button
        type="button"
        onClick={() => handleDeleteTask(id)}
        className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 transition-all shrink-0 cursor-pointer"
    >
        <Trash className="w-3.5 h-3.5" />
    </button>
    </div>
    );
}

export function Checklist() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("studyBunker_tasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [task, setTask] = useState("");

  useEffect(() => {
    localStorage.setItem("studyBunker_tasks", JSON.stringify(tasks));
  }, [tasks]);

  function handleDeleteTask(id){
    setTasks((tasks) => tasks.filter((item) => item.key !== id)); 
  }
  function handleCheckTask(id) {
    setTasks((prevTasks) =>
      prevTasks.map((item) =>
        item.key === id ? { ...item, completed: !item.completed } : item
      )
    );
  }

  function handleAddTask() {
    if (!task.trim()) return;

    const new_task = {
      key: crypto.randomUUID(),
      value: task.trim(),
      completed: false,
    };
    setTasks([new_task, ...tasks]);
    setTask("");
  }

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="flex flex-col h-full min-h-0 gap-2">

      <span className="text-white font-bold text-lg shrink-0">
        Personal Task Checklist
      </span>

      <div className="bg-[#090e1a] border border-slate-800 focus-within:border-cyan-400/60 rounded-lg flex items-center py-2 px-3 shrink-0">
        <button
          type="button"
          className="text-slate-500 hover:text-cyan-400 mr-1.5 transition-colors"
          onClick={handleAddTask}
        >
          <Plus className="w-4 h-4" />
        </button>
        <input
          className="w-full focus:outline-none text-sm text-slate-100 placeholder:text-slate-600 bg-transparent"
          type="text"
          placeholder="Add a Task..."
          onChange={(e) => setTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddTask()}
          value={task}
        />
      </div>

      <div className="flex-1 overflow-y-auto min-h-0 flex flex-col gap-1.5 mt-1 pr-1">
        {tasks
          .filter((item) => !item.completed)
          .map((prop) => (
            <Task
              key={prop.key}
              id={prop.key}
              task={prop.value}
              completed={prop.completed}
              handleCheckTask={handleCheckTask}
              handleDeleteTask={handleDeleteTask}
            />
          ))}

        {tasks
          .filter((item) => item.completed)
          .map((prop) => (
            <Task
              key={prop.key}
              id={prop.key}
              task={prop.value}
              completed={prop.completed}
              handleCheckTask={handleCheckTask}
              handleDeleteTask={handleDeleteTask}
            />
          ))}
      </div>

      <div className="flex justify-between items-center border-t border-slate-800/80 pt-2 mt-1 text-xs font-mono text-slate-400 shrink-0">
        <span>
          <strong className="text-cyan-400 font-semibold">{completedCount}</strong> of{" "}
          {tasks.length} tasks completed
        </span>
        {completedCount > 0 && (
          <button
            type="button"
            onClick={() => setTasks((prev) => prev.filter((t) => !t.completed))}
            className="text-slate-500 hover:text-rose-400 transition-colors"
          >
            Clear Done
          </button>
        )}
      </div>
    </div>
  );
}