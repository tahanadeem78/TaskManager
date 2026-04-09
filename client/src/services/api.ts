const API_URL = "/api";

interface Task {
    id: number;
    title: string;
}

// Get all tasks
export const getTasks = async (): Promise<Task[]> => {
    const res = await fetch(`${API_URL}/tasks`);
    return res.json();
};

// Create a new task
export const createTask = async (title: string): Promise<void> => {
    await fetch(`${API_URL}/tasks`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ title }),
    });
};

// Update a task
export const updateTask = async (id: number, title: string): Promise<void> => {
    await fetch(`${API_URL}/tasks/${id}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ title }),
    });
};

// Delete a task
export const deleteTask = async (id: number): Promise<void> => {
    await fetch(`${API_URL}/tasks/${id}`, {
        method: "DELETE",
    });
};