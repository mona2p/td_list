import React from 'react'
import Cart from './Cart'

const List = ({task, delTask, updateTask}) => {
  return (
    <div> 
    <div>
      <ol className="list-group">
        <Cart task={task} delTask={delTask} updateTask={updateTask}></Cart>
      </ol>
    </div>
    
    </div>

  )
}

export default List