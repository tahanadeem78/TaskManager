// Define the structure of a task
interface Task {
    id: number;
    title: string;
    description?: string;
    dueDate?: string;
    status?: string;
}

// Props received from parent component (App)
interface Props {
    tasks: Task[];
    onDelete: (id: number) => void;
    onEdit: (task: Task) => void;
}

export default function TaskList({ tasks, onDelete, onEdit }: Props) {

    // If no tasks exist
    if (tasks.length === 0) {
        return (
            <p className="text-center text-gray-500">
                No tasks yet. Add one above..
            </p>
        );
    }

    return (
        <ul className="space-y-3">
            {tasks.map((task) => {

                // Check if task is overdue
                const isOverdue =
                    task.dueDate &&
                    new Date(task.dueDate) < new Date();

                return (
                    <li
                        key={task.id}
                        className={`p-4 rounded-lg border shadow-sm transition
                        ${isOverdue ? "bg-red-100 border-red-300" : "bg-gray-50 border-gray-200"}`}
                    >
                        {/* Title */}
                        <div>
                            <p className="font-semibold">{task.title}</p>

                            <p
                                className={`text-xs mt-1 ${
                                    task.status === "completed"
                                        ? "text-green-600"
                                        : "text-yellow-600"
                                }`}
                            >
                                Status: {task.status}
                            </p>
                        </div>

                        {/* Description */}
                        {task.description && (
                            <p className="text-sm text-gray-600 mt-1">
                                {task.description}
                            </p>
                        )}

                        {/* Due Date */}
                        {task.dueDate && (
                            <p className="text-xs">
                                Due: {new Date(task.dueDate).toLocaleDateString()}

                                {new Date(task.dueDate) < new Date() && (
                                    <span className="text-red-600 ml-1">(Overdue)</span>
                                )}
                            </p>
                        )}

                        {/* Buttons */}
                        <div className="flex gap-2 mt-3">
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
                );
            })}
        </ul>
    );
}