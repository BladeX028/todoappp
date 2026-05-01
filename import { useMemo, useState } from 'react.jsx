import { useMemo, useState } from 'react';
import useLocalStorage from './hooks/useLocalStorage.js';
import TaskForm from './components/TaskForm.jsx';
import TaskList from './components/TaskList.jsx';
import FilterBar from './components/FilterBar.jsx';
import SearchBar from './components/SearchBar.jsx';
import { sortTasks } from './utils/helpers.js';

function App() {
  const [tasks, setTasks] = useLocalStorage('todo-tasks', []);
  const [filter, setFilter] = useState('Todas');
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('fecha');

  const completedCount = tasks.filter((task) => task.completed).length;
  const totalCount = tasks.length;

  const filteredTasks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return tasks.filter((task) => {
      const matchesFilter =
        filter === 'Todas'
          ? true
          : filter === 'Completadas'
          ? task.completed
          : !task.completed;
      const matchesSearch = normalizedQuery === '' || task.title.toLowerCase().includes(normalizedQuery);
      return matchesFilter && matchesSearch;
    });
  }, [tasks, filter, query]);

  const sortedTasks = useMemo(() => sortTasks(filteredTasks, sortBy), [filteredTasks, sortBy]);

  const handleAdd = (data) => {
    const id = typeof crypto !== 'undefined' && crypto.randomUUID
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

    const newTask = {
      id,
      title: data.title,
      priority: data.priority,
      dueDate: data.dueDate,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    setTasks([newTask, ...tasks]);
  };

  const handleToggle = (id) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)));
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleUpdate = (id, updates) => {
    setTasks(tasks.map((task) => (task.id === id ? { ...task, ...updates } : task)));
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <header className="rounded-[2rem] bg-white p-8 shadow-soft">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Gestor de tareas</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Tu espacio de productividad.
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
                Crea, organiza y filtra tus tareas con un diseño limpio y enfocado en la experiencia.
              </p>
            </div>

            <div className="rounded-3xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-slate-200/20">
              Listas activas: {totalCount}
            </div>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.4fr_0.9fr]">
          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">Agregar tarea</h2>
                  <p className="mt-1 text-sm text-slate-500">Escribe tu próxima acción y asigna prioridad.</p>
                </div>
              </div>

              <TaskForm onSubmit={handleAdd} submitLabel="Agregar tarea" />
            </div>

            <div className="space-y-4">
              <div className="grid gap-4 lg:grid-cols-[1fr_0.7fr]">
                <FilterBar
                  filter={filter}
                  onFilterChange={setFilter}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  completedCount={completedCount}
                  totalCount={totalCount}
                />
                <SearchBar query={query} onChange={setQuery} />
              </div>

              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900">Mis tareas</h2>
                    <p className="text-sm text-slate-500">{filteredTasks.length} resultado{filteredTasks.length !== 1 ? 's' : ''}</p>
                  </div>
                </div>

                {sortedTasks.length ? (
                  <TaskList tasks={sortedTasks} onToggle={handleToggle} onDelete={handleDelete} onUpdate={handleUpdate} />
                ) : (
                  <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center text-slate-500">
                    <p className="text-lg font-medium">No hay tareas que mostrar</p>
                    <p className="mt-2 text-sm">Empieza creando una tarea o ajusta tus filtros de búsqueda.</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <aside className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft">
            <div className="space-y-5">
              <div>
                <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Resumen rápido</p>
                <h2 className="mt-3 text-2xl font-semibold text-slate-900">Control total</h2>
              </div>

              <div className="grid gap-4">
                <div className="rounded-3xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Tareas completadas</p>
                  <p className="mt-3 text-3xl font-semibold text-emerald-700">{completedCount}</p>
                </div>

                <div className="rounded-3xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Tareas pendientes</p>
                  <p className="mt-3 text-3xl font-semibold text-slate-900">{totalCount - completedCount}</p>
                </div>

                <div className="rounded-3xl bg-slate-50 p-4">
                  <p className="text-sm text-slate-500">Orden actual</p>
                  <p className="mt-3 text-base font-semibold text-slate-900">
                    {sortBy === 'nada' ? 'Reciente' : sortBy === 'prioridad' ? 'Prioridad' : 'Fecha'}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
}

export default App;
