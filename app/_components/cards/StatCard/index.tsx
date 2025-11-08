interface StatCardProps {
  title: string;
  percentage: number;
  status: "good" | "warning" | "critical";
  Icon?: React.ReactNode;
}
const StatCard = ({ title, percentage, status, Icon }: StatCardProps) => {
  const statusColors = {
    good: "bg-green-500",
    warning: "bg-yellow-500",
    critical: "bg-red-500",
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-base font-medium text-gray-500 flex items-center space-x-2">
        {Icon ? Icon : null}
        <span>{title}</span>
      </h3>
      <div className="mt-4">
        <p className="text-2xl font-semibold text-gray-900">{percentage}%</p>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
          <div
            className={`${statusColors[status]} h-2 rounded-full transition-all duration-300`}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default StatCard;