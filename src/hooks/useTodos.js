import { useState, useEffect } from "react";
import { getTodos, deleteTodoById, updateTodo } from "../services/api";

export const useTodos = () => {
  const [todos, setTodos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    setIsLoading(true);
    try {
      const data = await getTodos();
      setTodos(data.todos);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleTodo = async (id) => {
    const todo = todos.find((t) => t.id === id);
    const updated = { ...todo, completed: !todo.completed };

    await updateTodo(id, updated);
    setTodos(todos.map((t) => (t.id === id ? updated : t)));
  };

  const deleteTodo = async (id) => {
    await deleteTodoById(id);
    setTodos(todos.filter((t) => t.id !== id));
  };

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      todo: text,
      completed: false,
    };
    setTodos([newTodo, ...todos]);
  };

  return { todos, isLoading, error, toggleTodo, deleteTodo, addTodo };
};
