"use client";

import React from "react";

const cn = (...classes: (string | undefined | boolean)[]) => classes.filter(Boolean).join(' ');

export interface DisplayCardType {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  date?: string;
  iconClassName?: string;
  titleClassName?: string;
  className?: string;
  onClick?: () => void;
  image?: string;
}

export default function DisplayCards({ cards }: { cards: DisplayCardType[] }) {
  return (
    <div className="grid [grid-template-areas:'stack'] place-items-center relative w-[280px] sm:w-[320px] h-[260px]">
      {cards.map((card, index) => (
        <div
          key={index}
          onClick={(e) => {
            e.stopPropagation();
            card.onClick?.();
          }}
          className={cn(
            "rounded-2xl shadow-lg border-2 border-slate-900 bg-white dark:bg-slate-900 flex flex-col p-4 sm:p-5 w-[240px] sm:w-[280px] h-[200px] sm:h-[240px] transition-all duration-500 ease-out cursor-pointer overflow-hidden",
            "hover:shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] dark:hover:shadow-[0_0_15px_rgba(224,248,63,0.3)]",
            card.className
          )}
        >
          {card.image && card.image !== 'css-mock' && (
            <div className="w-full h-[80px] sm:h-[100px] mb-3 rounded-lg overflow-hidden shrink-0 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-white/10 relative z-10 pointer-events-none">
              <img src={card.image} alt={card.title} className="w-full h-full object-cover" />
            </div>
          )}
          <div className="flex items-start gap-3 relative z-10 pointer-events-none flex-1">
            {card.icon && (
              <div className={cn("p-2 rounded-lg shrink-0", card.iconClassName || "bg-slate-100 dark:bg-slate-800")}>
                {card.icon}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <h3 className={cn("font-bold text-[14px] leading-tight line-clamp-2", card.titleClassName || "text-slate-900 dark:text-white")}>
                {card.title}
              </h3>
              {card.description && <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-1 sm:line-clamp-2">{card.description}</p>}
            </div>
          </div>
          {card.date && (
            <div className="mt-2 flex items-center justify-between relative z-10 pointer-events-none">
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{card.date}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
