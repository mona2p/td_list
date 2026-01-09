import React, { useEffect, useState } from 'react'
import "./App.css"
import List from './components/List'
import "../node_modules/bootstrap/dist/css/bootstrap.min.css"
import Form from'./components/Form'
import {api} from './api/apiResources.js'
import uuid from 'react-uuid'


const App = () => {
  const [task, setTask] = useState([])
  const fetchList = async () => {
    const res = await api.get("/todoList")
    setTask(res.data)
  }

  useEffect(() => {
    fetchList();
  },[task])

   const acceptTask = async (addTask) => {
    const data =  {
    "id" : uuid(),
    "task" : addTask,
    "complete" : false
   };

    await api.post('todoList',data)
  }

  const delTask = async (task_id) => {
   await api.delete(`/todoList/${task_id}`)
  }

  const updateTask = async (task_id, complete) => {
    await api.patch(`/todoList/${task_id}`,{complete})
  }

  return (
    <div className='mx-auto w-50 mt-5'>
     <Form acceptTask={acceptTask}></Form>
    <List task={task} delTask={delTask} updateTask={updateTask}></List>
    </div>
  )
}

export default App