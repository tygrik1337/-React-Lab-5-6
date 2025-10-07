import { useTodos } from "../hooks/useTodos";
import TodoItem from "./TodoItem";
import AddTodoForm from "./AddTodoForm";
import SearchBar from "./SearchBar";
import PaginationControls from "./PaginationControls";

export default function TodoList() {
  const {
    todos,
    isLoading,
    error,
    toggleTodo,
    deleteTodo,
    addTodo,
    editTodoTitle,
    searchTerm,
    setSearchTerm,
    currentPage,
    totalTodos,
    goToNextPage,
    goToPrevPage, 
  } = useTodos();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>Error: {error}</p>;

  return (
    <div className="todo-list">
      <h1>📝 Todo List</h1>

      
     
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      
      <AddTodoForm onAdd={addTodo} />

      
      {todos.length === 0 ? (
        <p className="empty">No todos found.</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={() => toggleTodo(todo.id)}
              onDelete={() => deleteTodo(todo.id)}
              onEdit={editTodoTitle} 
            />
          ))}
        </ul>
      )}

      
      <PaginationControls
        currentPage={currentPage}
        totalTodos={totalTodos}
        goToNextPage={goToNextPage}
        goToPrevPage={goToPrevPage}
      />
    </div>
  );
}
