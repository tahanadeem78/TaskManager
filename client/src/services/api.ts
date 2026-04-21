// Base URL for backend API
const API_URL = "/api";

// Get token from browser storage
const getToken = () => {
    return localStorage.getItem("token");
};

// Structure of task received from backend
interface Task {
    id: number;
    title: string;
    description?: string;
    dueDate?: string;
    status?: string;
}

// Structure of data sent when creating or updating a task
interface TaskFormData {
    title: string;
    description: string;
    dueDate: string;
    status?: string;
}

// Fetch all tasks
export const getTasks = async (): Promise<Task[]> => {
    const res = await fetch(`${API_URL}/tasks`);

    if (!res.ok) {
        throw new Error("Failed to load tasks");
    }

    return res.json();
};

// Create a task
export const createTask = async (taskData: TaskFormData): Promise<void> => {
    const res = await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify(taskData),
    });

    if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to create task");
    }
};

// Update a task
export const updateTask = async (id: number, taskData: TaskFormData): Promise<void> => {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify(taskData),
    });

    if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to update task");
    }
};

// Delete a task
export const deleteTask = async (id: number): Promise<void> => {
    const res = await fetch(`${API_URL}/tasks/${id}`, {
        method: "DELETE",
        headers: {
            Authorization: `Bearer ${getToken()}`,
        },
    });

    if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to delete task");
    }
};