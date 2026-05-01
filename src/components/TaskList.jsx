import TaskItem from './TaskItem.jsx';

function TaskList({ tasks, onUpdate, onDelete }) {
  return (
    <div>
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default TaskList;
