import { useState, useEffect } from 'react';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import FilterBar from './components/FilterBar.jsx';
import SearchBar from './components/SearchBar.jsx';
import useLocalStorage from './hooks/useLocalStorage.js';
import { sortTasks } from './utils/helpers.js';

function App() {
  const [tasks, setTasks] = useLocalStorage('tasks', []);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('date'); // 'date' or 'priority'

  const addTask = (task) => {
    setTasks([...tasks, { ...task, id: Date.now(), completed: false }]);
  };

  const updateTask = (id, updates) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, ...updates } : task));
  };

  const deleteTask = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(tasks.filter(task => task.id !== id));
    }
  };

  const filteredTasks = tasks.filter(task => {
    const matchesFilter = filter === 'all' || (filter === 'completed' && task.completed) || (filter === 'pending' && !task.completed);
    const matchesSearch = task.text.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const sortedTasks = sortTasks(filteredTasks, sortBy);
  const completedCount = tasks.filter(task => task.completed).length;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-4">
      <div className="w-full max-w-md sm:max-w-lg md:max-w-xl">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Todo App</h1>
        <TaskForm onAdd={addTask} />
        <div className="flex flex-col sm:flex-row justify-between items-center mb-4 gap-2">
          <FilterBar filter={filter} onFilterChange={setFilter} />
          <SearchBar search={search} onSearchChange={setSearch} />
        </div>
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm text-gray-600">Completed: {completedCount}/{tasks.length}</span>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="text-sm border rounded p-1">
            <option value="date">Sort by Date</option>
            <option value="priority">Sort by Priority</option>
          </select>
        </div>
        <TaskList tasks={sortedTasks} onUpdate={updateTask} onDelete={deleteTask} />
        {sortedTasks.length === 0 && <p className="text-center text-gray-500 mt-4">No tasks found.</p>}
      </div>
    </div>
  );
}

export default App;
