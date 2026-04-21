import { useEffect, useState } from "react";

// Structure of a task object
interface Task {
    id: number;
    title: string;
    description?: string;
    dueDate?: string;
    status?: string;
}

// Data sent to backend when saving a task
interface TaskFormData {
    title: string;
    description: string;
    dueDate: string;
    status: string;
}

// Props received from App component
interface Props {
    onSave: (taskData: TaskFormData) => void;
    editingId: number | null;
    tasks: Task[];
}

export default function TaskForm({ onSave, editingId, tasks }: Props) {
    // Form fields state
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [dueDate, setDueDate] = useState("");
    const [status, setStatus] = useState("todo");

    // Load task data into form when editing
    useEffect(() => {
        if (editingId !== null) {
            const taskToEdit = tasks.find((task) => task.id === editingId);

            if (taskToEdit) {
                setTitle(taskToEdit.title);
                setDescription(taskToEdit.description || "");

                // Format date for input field
                setDueDate(
                    taskToEdit.dueDate
                        ? new Date(taskToEdit.dueDate).toISOString().split("T")[0]
                        : "");

                setStatus(taskToEdit.status || "todo");
            }}
    }, [editingId, tasks]);

    return (
        <div className="flex flex-col gap-3 mb-4">

            {/* Task title input */}
            <input
                className="border border-gray-300 p-2 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            {/* Task description input */}
            <textarea
                className="border border-gray-300 p-2 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter description (optional)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            {/* Due date input */}
            <input
                type="date"
                className="border border-gray-300 p-2 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
            />

            {/* Status selection buttons */}
            <div className="flex gap-2">
                <button
                    type="button"
                    onClick={() => setStatus("todo")}
                    className={`px-4 py-2 rounded-lg ${
                        status === "todo"
                            ? "bg-yellow-500 text-white"
                            : "bg-gray-200"
                    }`}
                >
                    To Do
                </button>

                <button
                    type="button"
                    onClick={() => setStatus("completed")}
                    className={`px-4 py-2 rounded-lg ${
                        status === "completed"
                            ? "bg-green-500 text-white"
                            : "bg-gray-200"
                    }`}
                >
                    Completed
                </button>
            </div>

            {/* Save button */}
            <button
                onClick={() => {
                    // Send data to parent (App)
                    onSave({
                        title,
                        description,
                        dueDate,
                        status,
                    });

                    // Reset form after save
                    setTitle("");
                    setDescription("");
                    setDueDate("");
                    setStatus("todo");
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            >
                {editingId !== null ? "Update Task" : "Add Task"}
            </button>
        </div>
    );
}