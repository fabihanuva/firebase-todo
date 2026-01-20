import { useEffect, useState } from "react";
import { db } from "./firebase";
import { ref, push, onValue, remove, update } from "firebase/database";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState({});
  const [editId, setEditId] = useState(null);

  // ➕ ADD or ✏️ UPDATE
  const addOrUpdateTask = () => {
    if (task === "") return;

    if (editId) {
      update(ref(db, "tasks/" + editId), {
        name: task,
      });
      setEditId(null);
    } else {
      push(ref(db, "tasks"), {
        name: task,
      });
    }

    setTask("");
  };

  // 📖 READ
  useEffect(() => {
    const taskRef = ref(db, "tasks");
    onValue(taskRef, (snapshot) => {
      setTasks(snapshot.val() || {});
    });
  }, []);

  // ❌ DELETE
  const deleteTask = (id) => {
    remove(ref(db, "tasks/" + id));
  };

  // ✏️ MODIFY
  const editTask = (id, name) => {
    setTask(name);
    setEditId(id);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>🔥 Firebase CRUD To-Do App</h2>

      <input
        type="text"
        value={task}
        placeholder="Enter task"
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addOrUpdateTask}>
        {editId ? "Update" : "Add"}
      </button>

      <hr />

      {Object.keys(tasks).map((id) => (
        <div key={id}>
          <span>{tasks[id].name}</span>

          <button onClick={() => editTask(id, tasks[id].name)}>
            Edit
          </button>

          <button onClick={() => deleteTask(id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;










