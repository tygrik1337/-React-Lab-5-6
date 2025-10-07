import { useState, useEffect } from "react";
import { deleteTodoById, updateTodo } from "../services/api";

export const useTodos = () => {
  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  
  const [currentPage, setCurrentPage] = useState(1);
  const [limitPerPage, _setLimitPerPage] = useState(10);
  const [totalTodos, setTotalTodos] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");

  
  const fetchTodos = async () => {
    setIsLoading(true);
    try {
      const skip = (currentPage - 1) * limitPerPage;
      const res = await fetch(`https://dummyjson.com/todos?limit=${limitPerPage}&skip=${skip}`);
      if (!res.ok) throw new Error("Failed to fetch todos");
      const data = await res.json();
      setTodos(data.todos);
      setTotalTodos(data.total);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  
  useEffect(() => {
    fetchTodos();
  }, [currentPage, limitPerPage]);

  
  const toggleTodo = async (id) => {
    const todo = todos.find((t) => t.id === id);
    const updated = { ...todo, completed: !todo.completed };
    try {
      await updateTodo(id, updated);
      setTodos(todos.map((t) => (t.id === id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  };

  
  const deleteTodo = async (id) => {
    try {
      await deleteTodoById(id);
      setTodos(todos.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      todo: text,
      completed: false,
    };
    setTodos([newTodo, ...todos]);
  };

  
  const editTodoTitle = async (id, newTitle) => {
    try {
      const res = await fetch(`https://dummyjson.com/todos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ todo: newTitle }),
      });
      const updated = await res.json();
      setTodos(todos.map((t) => (t.id === id ? { ...t, todo: updated.todo } : t)));
    } catch (err) {
      setError(err.message);
    }
  };

  
  const filteredTodos = todos.filter((todo) =>
    todo.todo.toLowerCase().includes(searchTerm.toLowerCase())
  );

  
  const goToNextPage = () => {
    const totalPages = Math.ceil(totalTodos / limitPerPage);
    if (currentPage < totalPages) setCurrentPage((p) => p + 1);
  };

  const goToPrevPage = () => {
    if (currentPage > 1) setCurrentPage((p) => p - 1);
  };

  return {
    todos: filteredTodos,
    isLoading,
    error,
    toggleTodo,
    deleteTodo,
    addTodo,
    editTodoTitle,
    searchTerm,
    setSearchTerm,
    currentPage,
    limitPerPage,
    totalTodos,
    goToNextPage,
    goToPrevPage,
  };
};
