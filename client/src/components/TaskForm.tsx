import { useEffect, useState } from "react";

interface Task {
    id: number;
    title: string;
}

interface Props {
    onSave: (title: string) => void;
    editingId: number | null;
    tasks: Task[];
}

export default function TaskForm({ onSave, editingId, tasks }: Props) {
    const [title, setTitle] = useState("");

    useEffect(() => {
        if (editingId !== null) {
            const taskToEdit = tasks.find((task) => task.id === editingId);
            if (taskToEdit) {
                setTitle(taskToEdit.title);
            }
        }
    }, [editingId, tasks]);

    return (
        <div className="flex gap-2 mb-4">
            <input
                className="flex-1 border border-gray-300 p-2 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter task"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <button
                onClick={() => {
                    onSave(title);
                    setTitle("");
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            >
                {editingId !== null ? "Update" : "Add"}
            </button>
        </div>
    );
}