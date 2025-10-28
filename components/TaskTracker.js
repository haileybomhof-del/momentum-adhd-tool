import React, { useState, useEffect } from 'react';

// A placeholder for the actual confetti package
const triggerConfetti = () => {
  console.log('🎉 YAY! Confetti triggered!');
  // In a real app, you would call a function from your installed confetti library here.
  // Example: confetti({ particleCount: 100, spread: 70 });
};

const TaskTracker = () => {
  // 1. State for the list of tasks
  const [tasks, setTasks] = useState([]);
  // 2. State for the new task input
  const [newTask, setNewTask] = useState('');

  // 3. Load tasks from Local Storage when the component first loads
  useEffect(() => {
    const savedTasks = localStorage.getItem('momentum_tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []); // The empty array ensures this runs only once

  // 4. Save tasks to Local Storage whenever the 'tasks' state changes
  useEffect(() => {
    localStorage.setItem('momentum_tasks', JSON.stringify(tasks));
  }, [tasks]);

  // --- Functions ---

  const addTask = (e) => {
    e.preventDefault(); // Stop the form from refreshing the page
    if (!newTask.trim()) return; // Don't add empty tasks

    const task = {
      id: Date.now(), // Unique ID based on timestamp
      text: newTask.trim(),
      completed: false,
    };

    setTasks([...tasks, task]);
    setNewTask(''); // Clear the input field
  };

  const completeTask = (id) => {
    // Remove the task from the list
    setTasks(tasks.filter(task => task.id !== id));

    // 🎉 Trigger the confetti and positive reinforcement!
    triggerConfetti();

    // You can also add state here to show a "YAY!" message for a few seconds.
  };

  // --- Render ---

  return (
    <div>
      <h3>Add a New Task</h3>
      <form onSubmit={addTask} style={{ marginBottom: '20px' }}>
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="What's the task?"
          style={{ padding: '8px', marginRight: '10px', minWidth: '250px' }}
        />
        <button type="submit" style={{ padding: '8px 15px', cursor: 'pointer' }}>
          Add
        </button>
      </form>

      <h3>My Current Tasks ({tasks.length})</h3>
      {tasks.length === 0 ? (
        <p>You're all caught up! Add a new task to get started.</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {tasks.map((task) => (
            <li
              key={task.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px',
                margin: '5px 0',
                border: '1px solid #ccc',
                borderRadius: '5px',
              }}
            >
              <span>{task.text}</span>
              <button
                onClick={() => completeTask(task.id)}
                style={{
                  background: 'green',
                  color: 'white',
                  border: 'none',
                  padding: '5px 10px',
                  borderRadius: '3px',
                  cursor: 'pointer',
                }}
              >
                YAY! Done
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskTracker;
