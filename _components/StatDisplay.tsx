interface StatDisplayProps {
  stats: Array<{
    stat: { name: string };
    base_stat: number;
  }>;
}

export default function StatDisplay({ stats }: StatDisplayProps) {
  const maxStat = 200; // Maximum possible stat for scaling

  return (
    <div className="space-y-3">
      {stats.map((stat) => {
        const displayName = stat.stat.name
          .replace("-", " ")
          .split(" ")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ");

        const percentage = (stat.base_stat / maxStat) * 100;

        return (
          <div key={stat.stat.name}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{displayName}</span>
              <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{stat.base_stat}</span>
            </div>
            <div className="w-full bg-zinc-200 dark:bg-zinc-700 rounded-full h-2 overflow-hidden">
              <div
                className="bg-blue-500 h-full transition-all duration-300"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
