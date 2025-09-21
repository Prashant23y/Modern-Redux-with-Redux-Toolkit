import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTask, removeTask, toggleTask } from './tasksSlice'

function App() {
  const [text, setText] = useState('')
  const dispatch = useDispatch()
  const tasks = useSelector(state => state.tasks)

  const handleAddTask = () => {
    if (text.trim() !== '') {
      dispatch(addTask(text))
      setText('')
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>Task List App</h1>

      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={handleAddTask} style={{ marginLeft: 10 }}>
        Add Task
      </button>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <span
              style={{
                textDecoration: task.completed ? 'line-through' : 'none',
                marginRight: 10
              }}
            >
              {task.text}
            </span>
            <button onClick={() => dispatch(toggleTask(task.id))}>
              {task.completed ? 'Undo' : 'Complete'}
            </button>
            <button
              onClick={() => dispatch(removeTask(task.id))}
              style={{ marginLeft: 10 }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
