import { useState } from "react";

export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(todo.todo);

  const handleEditClick = () => setIsEditing(true);

  const handleSave = () => {
    if (newTitle.trim() && newTitle !== todo.todo) {
      onEdit(todo.id, newTitle);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") setIsEditing(false);
  };

  return (
    <li className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={onToggle}
      />

      {isEditing ? (
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          autoFocus
          className="edit-input"
        />
      ) : (
        <span className="todo-text">{todo.todo}</span>
      )}

      {isEditing ? (
        <button type="button" className="save-btn" onClick={handleSave}>
          💾 Save
        </button>
      ) : (
        <button type="button" className="edit-btn" onClick={handleEditClick}>
          ✏️ Edit
        </button>
      )}

      <button type="button" className="delete-btn" onClick={onDelete}>
        ❌
      </button>
    </li>
  );
}
