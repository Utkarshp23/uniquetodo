import './App.css'
import { useState } from 'react';
import Composer from './components/Composer';
import TaskList from './components/TaskList';

function App() {

  const [tasks,setTask] = useState([
    { id: 1, text: 'Sample Task 1', completed: false },
    { id: 2, text: 'Sample Task 2', completed: true }
  ]);

  function onToggleCompleted(id) {
    setTask(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  }

  return (
    <div className="App p-4 max-w-md mx-auto ">
      <Composer tasks={tasks} setTask={setTask}/>
      <TaskList tasks={tasks} setTask={setTask} onToggleCompleted={onToggleCompleted} />
    </div>
  )
}

export default App
