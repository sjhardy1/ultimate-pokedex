"use client";

import Image from "next/image";
import { useState } from "react";

interface SpriteViewerProps {
  normalSprite: string | null;
  shinySprite: string | null;
  pokemonName: string;
  types?: string[];
}

export default function SpriteViewer({ normalSprite, shinySprite, pokemonName, types = [] }: SpriteViewerProps) {
  const [showShiny, setShowShiny] = useState(false);

  const currentSprite = showShiny ? shinySprite : normalSprite;
  const hasShiny = shinySprite && shinySprite !== normalSprite;

  const getBackgroundStyle = () => {
    try {
      const { TYPE_COLORS } = require("./TypeBadge");
      if (types.length >= 2) {
        const c1 = TYPE_COLORS[types[0].toLowerCase()] || "#E5E7EB";
        const c2 = TYPE_COLORS[types[1].toLowerCase()] || c1;
        return { backgroundImage: `linear-gradient(135deg, ${c1} 0%, ${c2} 100%)` };
      }
      if (types.length === 1) {
        const c = TYPE_COLORS[types[0].toLowerCase()] || "#E5E7EB";
        return { backgroundImage: `linear-gradient(135deg, ${c} 0%, rgba(255,255,255,0.6) 100%)` };
      }
    } catch (e) {
      /* fallback */
    }
    return {};
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-56 h-56 flex items-center justify-center rounded-lg" style={getBackgroundStyle()}>
        {currentSprite ? (
          <Image
            src={currentSprite}
            alt={pokemonName}
            width={288}
            height={288}
            className="w-48 h-48 image-rendering-pixelated"
            style={{ imageRendering: "pixelated" }}
            priority
          />
        ) : (
          <div className="text-zinc-500 dark:text-zinc-400">No sprite available</div>
        )}
      </div>

      {hasShiny && (
        <button
          onClick={() => setShowShiny(!showShiny)}
          className="px-4 py-2 rounded-lg bg-red-700 hover:bg-red-800 text-white font-medium text-sm transition-all"
        >
          {showShiny ? "Show Normal" : "Show Shiny"}
        </button>
      )}
    </div>
  );
}
