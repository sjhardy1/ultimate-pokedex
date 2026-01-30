"use client";

import Image from "next/image";
import { useState } from "react";

interface SpriteViewerProps {
  normalSprite: string | null;
  shinySprite: string | null;
  pokemonName: string;
}

export default function SpriteViewer({ normalSprite, shinySprite, pokemonName }: SpriteViewerProps) {
  const [showShiny, setShowShiny] = useState(false);

  const currentSprite = showShiny ? shinySprite : normalSprite;
  const hasShiny = shinySprite && shinySprite !== normalSprite;

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Sprite display */}
      <div className="w-48 h-48 flex items-center justify-center bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900 dark:to-purple-900 rounded-lg">
        {currentSprite ? (
          <Image
            src={currentSprite}
            alt={pokemonName}
            width={192}
            height={192}
            className="w-auto h-auto"
            priority
          />
        ) : (
          <div className="text-zinc-500 dark:text-zinc-400">No sprite available</div>
        )}
      </div>

      {/* Shiny toggle button */}
      {hasShiny && (
        <button
          onClick={() => setShowShiny(!showShiny)}
          className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white font-medium text-sm transition-colors"
        >
          {showShiny ? "Show Normal" : "Show Shiny"}
        </button>
      )}
    </div>
  );
}
