import { useState } from 'react'
import TaskForm from './components/TaskForm.jsx'

import './App.css'


function App() {
  const [Task, setTask] = useState([])
  const addTask =(text)=>{
    const newTask={
      id:Date.now(),
      text:text,
      completed:false
    };
    setTask ([...Task, newTask])
  }

  return (
    <>
    <TaskForm onAddTask={addTask}></TaskForm>
    </>
  )
}

export default App
