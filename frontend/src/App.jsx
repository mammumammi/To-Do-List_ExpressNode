import { useEffect, useState } from 'react'
import './index.css';

const API_URL = 'http://localhost:3002';
function App() {
  
  const [todos, setTodos] = useState([]);
  const [newTask, setNewTask] = useState('');

  useEffect( () => {
    fetch(`${API_URL}/api/todos`)
    .then(response => response.json())
    .then(data => setTodos(data))
    .catch(error => consoler.error('Error fetching todos:',error));
  },[]);

  const handleAddTask = (event) => {
    event.preventDefault();

    fetch(`${API_URL}/api/todos`,{
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({task : newTask})
    })
    .then(response => response.json)
    .then(newTodo => {
      setTodos([...todos,newTodo]);
      setNewTask('');
    })
    .catch(error => console.error('Error adding task:',error));
  }

  const handleDeleteTask = (id) => {
    fetch(`${API_URL}/api/todos/${id}`,{
      method: 'DELETE',
    })
    .then(response => {
      if (response.ok) setTodos(todos.filter(todo => todo.id !== id));
    })
    .catch(error => console.error("Error Deleting task:",error));
  }


  return (
    <div className='w-screen  h-full min-h-screen'>
      <h1 className='text-center'>To-Do-List</h1>
      <div className='flex items-center justify-center flex-col space-y-5 mt-10'>

      <form onSubmit={handleAddTask} className='flex bg-amber-200 border-2 rounded-md p-5'>
        <input type="text"  id="" value = {newTask} onChange={ (e) => setNewTask(e.target.value)}
        placeholder='Add a new task'
        />
        <button type='submit'>Add Task</button>
      </form>

      <ul className='flex flex-col w-[30%] space-y-2 text-2xl'>
        {todos.map(todo => (
          <div className='flex flex-row'>

          <li key={todo.id} className='w-3/4'>
            {todo.task}
          </li>
            <button  className='w-1/4' key={todo.id} onClick={ ()=> handleDeleteTask(todo.id) }>Delete</button>
          </div>
        ))}
      </ul>
      </div>
    </div>
  )
}

export default App
