import React, {useState} from 'react';
function ToDo(){
    const [task, setTask] = useState(["Eat breakfast", "Go for work", "Read a book"]);
    const [newTask, setNewTask] = useState("");
    function handleChange(event){
        setNewTask(event.target.value);

    }
    function addTask() {
        if(newTask.trim() !== ""){
            setTask(t => [...t, newTask]);
            setNewTask("");
        }
    }
    function deleteTask(index) {
        const updatedTasks = task.filter((_, i) => i !== index);
        setTask(updatedTasks);

    }
    function moveTaskUp(index) {
        const updatedTasks = [...task];
        if (index > 0) {
            const temp = updatedTasks[index - 1];
            updatedTasks[index - 1] = updatedTasks[index];
            updatedTasks[index] = temp;
            setTask(updatedTasks);
        }

    }
    function moveTaskDown(index) {
        const updatedTasks = [...task];
        if (index < updatedTasks.length - 1) {
            const temp = updatedTasks[index + 1];
            updatedTasks[index + 1] = updatedTasks[index];
            updatedTasks[index] = temp;
            setTask(updatedTasks);
        }

    }   

    return(

        <div className ="todo-container">
            <h1 className='header'>To Do List</h1>
            <div className='task-list'>

                <input type='text' value={newTask} onChange={handleChange} placeholder='Enter new task'/>
                <button className='add-button' onClick={addTask}>Add Task</button>

            </div>
            <ol>
                {task.map((element, index) => 
                    <li key={index}>
                        {element}
                        <button onClick={() => deleteTask(index)}>Delete</button>
                        <button onClick={() => moveTaskUp(index)}>Up</button>
                        <button onClick={() => moveTaskDown(index)}>Down</button>
                    </li>
                )}
            </ol>
        </div>
        
    )
}
export default ToDo;