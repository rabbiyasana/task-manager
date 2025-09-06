import { useState } from "react"

function TaskForm({onAddTask}) {
  const [inputValue, setInputValue] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault() 
    if (inputValue.trim()){
        onAddTask(inputValue)
        setInputValue('')
    }
    console.log("Form submitted with:", inputValue)
  }

  return (
    <>
      <h1>Here is a form</h1>
      <form className="task_form" onSubmit={handleSubmit}>
        <input 
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Add a new task"
        />
        <button type="submit">Add task</button>
      </form>
    </>
  )
}

export default TaskForm
