

export default function Composer ({tasks, setTask}){

    return(
        <div className="flex flex-col gap-2">
            <h3 className="text-lg font-bold">Let's Do this</h3>
            <input id="task-input" type="text" placeholder='Enter task' className="border border-gray-300 p-2 rounded-md"/>
            <button onClick={() => {
                const newTask = {
                    id: Date.now(),
                    text: document.getElementById('task-input').value,
                    completed: false
                };
                setTask([...tasks, newTask]);
            }} className="bg-blue-500 text-white p-2 rounded-md">Add task</button>
        </div>
    );
}