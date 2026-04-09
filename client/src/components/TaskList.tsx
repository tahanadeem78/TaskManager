interface Task {
    id: number;
    title: string;
}

interface Props {
    tasks: Task[];
    onDelete: (id: number) => void;
    onEdit: (task: Task) => void;
}

export default function TaskList({ tasks, onDelete, onEdit }: Props) {
    return (
        <ul className="space-y-2">
            {tasks.map((task) => (
                <li
                    key={task.id}
                    className="flex justify-between items-center bg-gray-50 border border-gray-200 p-3 rounded-lg shadow-sm hover:shadow-md transition"
                >
                    <span className="text-gray-800 font-medium">{task.title}</span>

                    <div className="flex gap-2">
                        <button
                            onClick={() => onEdit(task)}
                            className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg transition"
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => onDelete(task.id)}
                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg transition"
                        >
                            Delete
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    );
}