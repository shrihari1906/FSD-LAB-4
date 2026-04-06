import { useEffect, useState } from 'react';
import axios from 'axios';

const API_BASE = 'http://localhost:3000/api';

function App() {

  const [count, setCount] = useState(0);
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [apiMessage, setApiMessage] = useState('');

  useEffect(() => {
    axios.get(`${API_BASE}/hello`)
      .then(res => setApiMessage(res.data.message))
      .catch(() => setApiMessage('API not working'));
  }, []);

  useEffect(() => {
    axios.get(`${API_BASE}/tasks`)
      .then(res => setTasks(res.data))
      .catch(() => alert("Backend not running"));
  }, []);

  const addTask = async (e) => {
    e.preventDefault();

    if (!newTitle) return;

    const res = await axios.post(`${API_BASE}/tasks`, {
      title: newTitle
    });

    setTasks([...tasks, res.data]);
    setNewTitle('');
  };

  const toggleTask = async (id) => {
    const res = await axios.patch(`${API_BASE}/tasks/${id}/toggle`);

    setTasks(tasks.map(t =>
      t.id === id ? res.data : t
    ));
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>React + Express Lab</h1>

      <p>{apiMessage}</p>

      <h2>Counter</h2>
      <p>{count}</p>

      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(0)}>Reset</button>

      <hr />

      <h2>Tasks</h2>

      <form onSubmit={addTask}>
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          placeholder="Enter task"
        />
        <button>Add</button>
      </form>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
            />
            {task.title}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default App;