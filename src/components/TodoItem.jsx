export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={todo.completed ? "completed" : ""}>
      <input type="checkbox" checked={todo.completed} onChange={onToggle} />
      <span className="todo-text">{todo.todo}</span>
      <button onClick={onDelete}>❌</button>
    </li>
  );
}
