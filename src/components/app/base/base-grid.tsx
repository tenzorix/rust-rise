"use client";

import { Skeleton } from "../skeleton";
import type { BaseGridProps } from "./../types";
import Base from "./base";

export default function BaseGrid({
    bases,
    filteredBases,
    loading,
    favoriteBaseIds,
    onFavoriteToggle,
}: BaseGridProps) {
    return (
        <div className="resultsBaseContainer">
            {loading
                ? bases
                      .slice(0, 8)
                      .map((base) => (
                          <Skeleton key={`${base.id}-skeleton`} className="resultBaseSkeleton" />
                      ))
                : filteredBases.map((base) => {
                      const { id, ...baseProps } = base;

                      return (
                          <Base
                              key={id}
                              {...baseProps}
                              isFavorite={favoriteBaseIds.has(id)}
                              onFavoriteToggle={() => onFavoriteToggle(id)}
                          />
                      );
                  })}
        </div>
    );
}
