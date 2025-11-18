import React, { useState } from 'react'
import 'remixicon/fonts/remixicon.css'

function App() {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])
  const submitHandler = (e) => {
    e.preventDefault()
    const copyTask = [...task];
    copyTask.push({title, details})
    setTask(copyTask)
   
    setTitle('')
    setDetails('')
  }
  const deleteNote = (idx) =>{
    const copyTask = [...task];
    copyTask.splice(idx, 1);
    setTask(copyTask)

  }
  

  return (
<div className='h-screen lg:flex bg-black text-white '>
  <form onSubmit = {(e) => {
    submitHandler(e)
  }} className='flex lg:w-1/2 gap-4  p-10 flex-col items-start '>
 <h1 className='text-4xl font-bold'>Add Notes</h1>
      <input 
      type = "text" 
      placeholder='Enter Notes Heading '
      className='px-5 py-2 border-2 w-full outline-none rounded font-medium'
      value={title}
      onChange={(e)=> {
        setTitle(e.target.value)
      }} />
      <textarea 
      type ="text"
      placeholder='Enter Details'
      className=' px-5 py-2 h-32 border-2 w-full outline-none rounded '
      value={details}
      onChange={(e)=>{
        setDetails(e.target.value)
      }}
      ></textarea>
      <button className=' px-5 active:scale-95 py-2 w-full text-black bg-white border-2 rounded'>Add Notes    
      </button>
  </form>
  <div className='  lg:border-l-2 lg:w-1/2    p-10'>
  <h1 className='text-4xl font-bold'>Your Notes</h1>
  <div className='flex gap-5 items-start justify-start flex-wrap h-[90%] overflow-auto mt-5'>
    {task.map(function(elem, idx){
     return <div  key ={idx} className=' relative h-52 w-42 rounded-2xl bg-cover text-black  px-9 py-12 bg-[url("https://media.tenor.com/NhqjeNTr3VgAAAAi/spiral-notepad-objects.gif")]  '>
      <h2 onClick ={()=>{
        deleteNote(idx)
      }} className='absolute top-7 right-2 cursor-pointer active:scale-95 rounded-full'><i class="ri-close-line"></i></h2>
        <h3 className='leading-tight text-xl  font-bold'>{elem.title}</h3>
        <p className='leading-tight text-xs mt-2 text-gray-600'>{elem.details}</p>
      </div>
    })}
    
   
    </div>
  </div>
</div>
  )
}

export default App
