import { useState } from 'react';

function TaskItem({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [editPriority, setEditPriority] = useState(task.priority);
  const [editDueDate, setEditDueDate] = useState(task.dueDate || '');

  const priorityColors = { high: 'bg-red-100 text-red-800', medium: 'bg-yellow-100 text-yellow-800', low: 'bg-green-100 text-green-800' };

  const handleSave = () => {
    onUpdate(task.id, { text: editText.trim(), priority: editPriority, dueDate: editDueDate || null });
    setIsEditing(false);
  };

  return (
    <div className={`task-item bg-white p-4 rounded-lg shadow-sm mb-2 border-l-4 ${task.completed ? 'border-green-500' : 'border-gray-300'}`}>
      {isEditing ? (
        <div>
          <input value={editText} onChange={(e) => setEditText(e.target.value)} className="w-full p-2 border rounded mb-2" />
          <select value={editPriority} onChange={(e) => setEditPriority(e.target.value)} className="p-2 border rounded mb-2">
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <input type="date" value={editDueDate} onChange={(e) => setEditDueDate(e.target.value)} className="p-2 border rounded mb-2" />
          <button onClick={handleSave} className="bg-green-500 text-white p-2 rounded mr-2">Save</button>
          <button onClick={() => setIsEditing(false)} className="bg-gray-500 text-white p-2 rounded">Cancel</button>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={(e) => onUpdate(task.id, { completed: e.target.checked })}
              className="mr-2"
            />
            <span className={`${task.completed ? 'line-through text-gray-500' : ''} flex-1`}>{task.text}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 rounded text-xs ${priorityColors[task.priority]}`}>{task.priority}</span>
            {task.dueDate && <span className="text-sm text-gray-600">{new Date(task.dueDate).toLocaleDateString()}</span>}
            <button onClick={() => setIsEditing(true)} className="text-blue-500 hover:text-blue-700">Edit</button>
            <button onClick={() => onDelete(task.id)} className="text-red-500 hover:text-red-700">Delete</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TaskItem;
