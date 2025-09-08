

export default function TaskList({tasks, setTask, onToggleCompleted}){
    return(
        <div className="mt-4">
            <h3 className="text-lg font-bold">Task List</h3>
            <ul className="mt-2">
                {tasks.map((task) => (
                    <div key={task.id} className="flex items-center gap-2 mb-2 p-2 border border-gray-300 rounded-md">
                        <div className="w-4 h-4">
                            <input
                                type="checkbox"
                                checked={task.completed}
                                onChange={() => {
                                    onToggleCompleted(task.id);
                                }}
                            />
                        </div>
                        <span className={task.completed ? 'line-through' : ''}>{task.text}</span>
                        <div className="flex-1" />
                        <button
                            className="bg-red-500 text-white p-1 rounded-md"
                            onClick={() => setTask(tasks.filter(t => t.id !== task.id))}
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </ul>
        </div>
    );

}