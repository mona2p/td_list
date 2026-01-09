import React, { useState } from 'react'

const Form = ({acceptTask}) => {
  const [addTask, setAddTask] = useState('')
  const formHandle = () => {
    acceptTask(addTask)
    setAddTask('')
  }
  return (
  <div>
    <div className='row'>
      <div className='col-6'>
       <input value={addTask} onChange={ e => setAddTask(e.currentTarget.value)} type="text" className='form-control' placeholder='Enter Text'/>
      </div>
      <div className='col-3'>
        <button type='button' onClick={ () => formHandle()} className='btn btn-primary'><i className="fa-solid fa-plus"></i>Add</button>
      </div>

    </div>
   </div>
  )
}

export default Form