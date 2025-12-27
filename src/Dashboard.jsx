import React from 'react';
import TaskColumns from './TaskColumns';
import TaskForm from './TaskForm';

function Dashboard({section, task, setTasks, handleDelete, setActivateCard, onDrop}) {
  return (
    <>
    <TaskForm setTasks={setTasks}/>
    <div className='app_main'>
    <TaskColumns section='To do' task={task} handleDelete={handleDelete} setActivateCard={setActivateCard} onDrop={onDrop}/>
    <TaskColumns section='Doing' task={task} handleDelete={handleDelete} setActivateCard={setActivateCard} onDrop={onDrop}/>
    <TaskColumns section='Done' task={task} handleDelete={handleDelete} setActivateCard={setActivateCard} onDrop={onDrop}/>


    </div>
    
    </>
  )
}

export default Dashboard