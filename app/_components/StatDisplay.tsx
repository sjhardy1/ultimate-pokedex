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
        
        // Spectrum-based coloring: red (0) -> yellow (50) -> green (100+)
        // Stats above 120 are high, below 40 are low
        // Use softer HSL colors for a smooth gradient
        let hue, saturation, lightness;
        if (stat.base_stat < 40) {
          // Red spectrum: very low stats
          hue = 0;
          saturation = 80;
          lightness = 50;
        } else if (stat.base_stat < 80) {
          // Orange to yellow: low to medium
          hue = 30 + (stat.base_stat - 40) * 0.9;
          saturation = 80;
          lightness = 50;
        } else if (stat.base_stat < 120) {
          // Yellow to lime: medium to high
          hue = 66 + (stat.base_stat - 80) * 0.9;
          saturation = 75;
          lightness = 45;
        } else {
          // Green: very high stats
          hue = 120;
          saturation = 70;
          lightness = 45;
        }
        
        const barColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`;

        return (
          <div key={stat.stat.name}>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{displayName}</span>
              <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{stat.base_stat}</span>
            </div>
            <div className="w-full bg-zinc-200 dark:bg-zinc-700 rounded-full h-2 overflow-hidden">
              <div
                className="h-full transition-all duration-300"
                style={{ width: `${percentage}%`, backgroundColor: barColor }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
