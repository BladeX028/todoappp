function SearchBar({ search, onSearchChange }) {
  return (
    <input
      type="text"
      value={search}
      onChange={(e) => onSearchChange(e.target.value)}
      placeholder="Search tasks..."
      className="p-2 border rounded w-full sm:w-auto"
    />
  );
}

export default SearchBar;
