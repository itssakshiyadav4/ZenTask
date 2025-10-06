import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Search,
  CheckCircle2,
  Circle,
  Calendar,
  Flag,
  Trash2,
  Edit3,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import AddTaskDialog from "@/components/AddTaskDialog";

interface Task {
  id: string;
  title: string;
  completed: boolean;
  category: "work" | "study" | "personal";
  priority: "low" | "medium" | "high";
  dueDate?: Date;
}

interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onAddTask: (task: Omit<Task, "id">) => void; // ✅ FIXED TYPE
  onEditTask: (id: string, updatedTask: Omit<Task, "id">) => void;
}

const categoryColors = {
  work: "bg-work text-work-foreground",
  study: "bg-study text-study-foreground",
  personal: "bg-personal text-personal-foreground",
};

const priorityColors = {
  low: "border-l-success",
  medium: "border-l-warning",
  high: "border-l-destructive",
};

export default function TaskList({
  tasks,
  onToggleTask,
  onDeleteTask,
  onAddTask,
  onEditTask,
}: TaskListProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedPriority, setSelectedPriority] = useState<string>("all");

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || task.category === selectedCategory;
    const matchesPriority = selectedPriority === "all" || task.priority === selectedPriority;
    return matchesSearch && matchesCategory && matchesPriority;
  });

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric" }).format(date);
  };

  const isOverdue = (date: Date) => {
    return date < new Date() && date.toDateString() !== new Date().toDateString();
  };

  const handleEditClick = (task: Task) => {
    setEditingTask(task);
    setDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-3xl font-bold text-foreground"
        >
          Your Tasks
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Button
            onClick={() => {
              setEditingTask(null); // ensure add mode
              setDialogOpen(true);
            }}
            className="gradient-primary"
          >
            <Plus className="w-4 h-4 mr-2" />
            Add Task
          </Button>
        </motion.div>
      </div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col md:flex-row gap-4"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search tasks..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 focus-ring"
          />
        </div>

        <div className="flex gap-2">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 rounded-md border border-border bg-background text-foreground focus-ring"
          >
            <option value="all">All Categories</option>
            <option value="work">Work</option>
            <option value="study">Study</option>
            <option value="personal">Personal</option>
          </select>

          <select
            value={selectedPriority}
            onChange={(e) => setSelectedPriority(e.target.value)}
            className="px-3 py-2 rounded-md border border-border bg-background text-foreground focus-ring"
          >
            <option value="all">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </motion.div>

      {/* Task list */}
      <div className="space-y-3">
        <AnimatePresence>
          {filteredTasks.map((task, index) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
              layout
            >
              <Card className={cn("glass-card hover:shadow-floating transition-smooth border-l-4", priorityColors[task.priority])}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 flex-1">
                      <button onClick={() => onToggleTask(task.id)} className="text-primary hover:text-primary-glow transition-smooth">
                        {task.completed ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          <Circle className="w-5 h-5" />
                        )}
                      </button>

                      <div className="flex-1">
                        <h3
                          className={cn(
                            "font-medium transition-smooth",
                            task.completed ? "text-muted-foreground line-through" : "text-foreground"
                          )}
                        >
                          {task.title}
                        </h3>

                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={categoryColors[task.category]}>{task.category}</Badge>
                          <Badge variant="outline" className="text-xs">
                            <Flag className="w-3 h-3 mr-1" />
                            {task.priority}
                          </Badge>

                          {task.dueDate && (
                            <Badge
                              variant="outline"
                              className={cn(
                                "text-xs",
                                isOverdue(task.dueDate) && !task.completed && "border-destructive text-destructive"
                              )}
                            >
                              <Calendar className="w-3 h-3 mr-1" />
                              {formatDate(task.dueDate)}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0" onClick={() => handleEditClick(task)}>
                        <Edit3 className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                        onClick={() => onDeleteTask(task.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredTasks.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-lg font-medium text-foreground mb-2">No tasks found</h3>
            <p className="text-muted-foreground">
              {searchTerm || selectedCategory !== "all" || selectedPriority !== "all"
                ? "Try adjusting your filters or search term"
                : "Get started by adding your first task!"}
            </p>
            {!searchTerm && selectedCategory === "all" && selectedPriority === "all" && (
              <Button
                onClick={() => {
                  setEditingTask(null);
                  setDialogOpen(true);
                }}
                className="mt-4 gradient-primary"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Task
              </Button>
            )}
          </motion.div>
        )}
      </div>

      {/* ✅ Shared Add/Edit Dialog */}
      <AddTaskDialog
        open={dialogOpen}
        onOpenChange={(v) => {
          setDialogOpen(v);
          if (!v) setEditingTask(null);
        }}
        editingTask={editingTask}
        onAddTask={(newTask) => {
          onAddTask(newTask); // ✅ connect properly
          setDialogOpen(false);
        }}
        onUpdateTask={(id, updatedTask) => {
          onEditTask(id, updatedTask);
          setDialogOpen(false);
        }}
      />
    </div>
  );
}