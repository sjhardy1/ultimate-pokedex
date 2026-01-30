interface TypeBadgeProps {
  type: string;
}

// Exported hex color map for type backgrounds (used for gradients)
export const TYPE_COLORS: Record<string, string> = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  grass: "#7AC74C",
  electric: "#F7D02C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

export default function TypeBadge({ type }: TypeBadgeProps) {
  const bgClass = "inline-block px-3 py-1 rounded-full text-xs font-semibold capitalize";
  const color = TYPE_COLORS[type.toLowerCase()] || "#A8A77A";

  return (
    <span style={{ backgroundColor: color, color: "white" }} className={bgClass}>
      {type}
    </span>
  );
}
