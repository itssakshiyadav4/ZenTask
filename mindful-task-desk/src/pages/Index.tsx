import { useEffect, useState } from "react";
import Layout from "@/components/Layout";
import Dashboard from "@/components/Dashboard";
import TaskList from "@/components/TaskList";
import AddTaskDialog from "@/components/AddTaskDialog";

interface Task {
  _id?: string; // from backend
  id?: string; // fallback
  title: string;
  completed: boolean;
  category?: "work" | "study" | "personal";
  priority?: "low" | "medium" | "high";
  dueDate?: Date;
}

const Index = () => {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [showAddTask, setShowAddTask] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("token"); // ✅ use auth token

  // ✅ Fetch tasks from backend
  const fetchTasks = async () => {
    if (!token) return;
    try {
      setLoading(true);
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/tasks`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setTasks(
        data.map((task: any) => ({
          ...task,
          id: task._id,
          dueDate: task.dueDate ? new Date(task.dueDate) : undefined,
          category: task.category || "personal",
          priority: task.priority || "medium",
        }))
      );
    } catch (err) {
      console.error("Error fetching tasks:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // ✅ Toggle Task Completion
  const handleToggleTask = async (id: string) => {
    const updated = tasks.find((t) => t.id === id || t._id === id);
    if (!updated) return;

    const newStatus = !updated.completed;
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id || t._id === id ? { ...t, completed: newStatus } : t
      )
    );

    try {
      await fetch(`${import.meta.env.VITE_API_URL}/api/tasks/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ completed: newStatus }),
      });
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  // ✅ Delete Task
  const handleDeleteTask = async (id: string) => {
    setTasks(tasks.filter((t) => t.id !== id && t._id !== id));
    try {
      await fetch(`${import.meta.env.VITE_API_URL}/api/tasks/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  // ✅ Add New Task
  const handleAddTask = async (newTask: Omit<Task, "id">) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/tasks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newTask),
      });
      const data = await res.json();
      setTasks((prev) => [...prev, { ...data, id: data._id }]);
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  // ✅ Edit Task
  const handleEditTask = async (id: string, updatedTask: Omit<Task, "id">) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/tasks/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updatedTask),
      });
      const data = await res.json();
      setTasks((prev) =>
        prev.map((t) => (t.id === id || t._id === id ? { ...data, id: data._id } : t))
      );
    } catch (err) {
      console.error("Error editing task:", err);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard tasks={tasks} />;
      case "tasks":
        return (
          <TaskList
            tasks={tasks}
            onToggleTask={handleToggleTask}
            onDeleteTask={handleDeleteTask}
            onAddTask={() => setShowAddTask(true)}
            onEditTask={handleEditTask}
          />
        );
      case "calendar":
        return (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📅</div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Calendar View</h2>
            <p className="text-muted-foreground">
              Coming soon! This will show your tasks in a calendar layout.
            </p>
          </div>
        );
      case "settings":
        return (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">⚙️</div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Settings</h2>
            <p className="text-muted-foreground">Customize your ZenTask experience.</p>
          </div>
        );
      default:
        return <Dashboard tasks={tasks} />;
    }
  };

  return (
    <>
      <Layout currentPage={currentPage} onPageChange={setCurrentPage}>
        {loading ? (
          <div className="text-center py-12 text-muted-foreground">Loading tasks...</div>
        ) : (
          renderPage()
        )}
      </Layout>

      <AddTaskDialog
        open={showAddTask}
        onOpenChange={setShowAddTask}
        onAddTask={handleAddTask}
      />
    </>
  );
};

export default Index;