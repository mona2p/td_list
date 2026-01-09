import React from 'react'

const Cart = ({task,delTask,updateTask}) => {
  const handleDel = (id) =>{
    // eslint-disable-next-line no-restricted-globals
    if(confirm("Are u sure?")){
      delTask(id)
    }
  }
  return (
    <div>
     {
        task.map((task, index) => (
            <div key={task.id} className={task.complete ? 'list-group-item w-100 mt-3 shadow-sm bg-success text-decoration-line-through text-white' : 'list-group-item w-100 mt-3 shadow-sm'}>
            <div className='row'>
                <div className="col-9 offset-1"><input onClick={() => updateTask(task.id, !task.complete)} type='checkbox' className='me-2' checked={task.complete}/>{task.task}</div>
                <div className="col"><i className="fa-solid fa-trash" onClick={ () => handleDel(task.id)}></i></div>
            </div>
        </div>
        ))
    }
     
    </div>
  )
}

export default Cart