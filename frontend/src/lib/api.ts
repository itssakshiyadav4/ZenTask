const API_URL = import.meta.env.VITE_API_URL || "https://zentask-yu0e.onrender.com/api";

// 🔹 Helper to handle responses safely
const handleResponse = async (res: Response) => {
  try {
    const data = await res.json().catch(() => ({})); // Safely parse JSON
    if (!res.ok) {
      // Throw with readable message
      throw new Error(data.message || `Request failed with ${res.status}`);
    }
    return data;
  } catch (err) {
    console.error("API Error:", err);
    throw err;
  }
};

// 🔹 Register user
export const registerUser = async (name: string, email: string, password: string) => {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
  return handleResponse(res);
};

// 🔹 Login user
export const loginUser = async (email: string, password: string) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return handleResponse(res);
};

// 🔹 Get all tasks
export const getTasks = async (token: string) => {
  const res = await fetch(`${API_URL}/tasks`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(res);
};

// 🔹 Add new task
export const addTask = async (token: string, title: string, dueDate: string) => {
  const res = await fetch(`${API_URL}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ title, dueDate }),
  });
  return handleResponse(res);
};

// 🔹 Update existing task
export const updateTask = async (token: string, id: string, title: string, dueDate: string) => {
  const res = await fetch(`${API_URL}/tasks/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ title, dueDate }),
  });
  return handleResponse(res);
};
