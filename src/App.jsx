import React, { useState } from 'react'


const App = () => {


  const [data, setData] = useState('')
  const [task, setTask] = useState([])

  const submitData = (e)=>{
    e.preventDefault()
    const newTask = [...task]
    newTask.push(data)
    setTask(newTask)

    setData('')
  }

  const deleteItem = (idx)=>{
   const newTask = [...task]
    newTask.splice(idx, 1)
    setTask(newTask)
  }

  // const toogleCompleted = (idx)=>{
  //   const check = task.map(function(e){
  //     e.idx === idx ? {...e, completed : !e.completed} : e
  //   })
  //   setTask(check)
  // }


  return (
    <div className='flex flex-col bg-gray-900 h-screen w-full  '>
      <form onSubmit={submitData}>
      <div className='flex gap-20 text-white p-10'>
        <input 
        onChange={(e)=>{
          setData(e.target.value)
        }}
        value={data}
        className='w-100 border-2 border-amber-300 rounded py-1' type="text" placeholder='Enter your task' />
        <button  className='bg-green-600 py-1 px-5 rounded active:scale-95 hover:bg-green-800'>Add Task</button>
      </div>
      </form>
      <div className='text-white p-10 '>
        <h1 className='text-2xl pb-3'>Your Tasks</h1>
        <div className='flex flex-col gap-5 justify-center'>
          {task.map(function(idx){
            return(
              <div key={idx} className='flex gap-5 items-center'>
                <input className='mr-2 mt-1' type="checkbox" />
                {task}
                <button onClick={deleteItem} className='px-3 py-1 text-lg bg-red-700 rounded active:scale-95'>Delete</button>
              </div>
            )
          })
          }
        </div>
      </div>
    </div>
  )
}

export default App
