interface FilterBarProps {
  activeFilter: "all" | "active" | "completed";
  onFilterChange: (filter: "all" | "active" | "completed") => void;
  taskStats: {
    total: number;
    active: number;
    completed: number;
  };
}

export const FilterBar: React.FC<FilterBarProps> = ({
  activeFilter,
  onFilterChange,
  taskStats,
}) => {
  const filters: Array<{
    key: "all" | "active" | "completed";
    label: string;
    count: number;
  }> = [
    { key: "all", label: "All Tasks", count: taskStats.total },
    { key: "active", label: "Active", count: taskStats.active },
    { key: "completed", label: "Completed", count: taskStats.completed },
  ];

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="flex flex-wrap gap-2">
        {filters.map(({ key, label, count }) => (
          <button
            key={key}
            onClick={() => onFilterChange(key)}
            className={`px-4 py-2 rounded-lg font-medium transition duration-200 ${
              activeFilter === key
                ? "bg-primary text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {label} <span className="ml-1 text-sm">({count})</span>
          </button>
        ))}
      </div>
    </div>
  );
};
