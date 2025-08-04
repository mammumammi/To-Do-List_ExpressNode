import { useState } from 'react'
import './index.css';
function App() {
 

  return (
    <div className='w-screen h-full min-h-screen'>
      <h1 className='text-center'>To-Do-List</h1>
      <form onSubmit={handleAddTask}></form>
    </div>
  )
}

export default App
