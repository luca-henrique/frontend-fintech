import React from "react";

export const LocationCard: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-xl border border-primary/5 shadow-sm overflow-hidden p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h4 className="text-base font-bold text-slate-900">
          Location & Settings
        </h4>
        <button className="text-primary text-sm font-bold hover:underline">
          Change
        </button>
      </div>

      <div className="h-40 bg-slate-200 relative group overflow-hidden rounded-lg">
        <div
          className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDPnmkzakz1apgJHkVhXfyLJ0Dzd9gfisbslq5Mw2B31EialC1iPyudAw4LfsaWu5haUyw0CkbOVM_K_oz5QsPhTT6dlyVvMqMAEJfaekHxhhAJkumM1ImtQWcbGVa9z-6aoHTZbmOgOgcZgSgBVKXkNhmBgK8dmJ1qurrtB1Nan94I-93C4dlGRspun_CitUAw7qqqha1i3h8CPLjEqNSYhEqadiILar2RTS08wDSxIfjg-sMz_-YemwnvZE-CEwp0T4YA7XEVa-A')",
            filter: "grayscale(100%) opacity(0.5)",
          }}
        ></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="size-8 bg-primary/20 rounded-full flex items-center justify-center">
            <div className="size-4 bg-primary rounded-full border-2 border-white shadow-md"></div>
          </div>
        </div>
      </div>

      <div className="space-y-3 mt-2">
        <div className="flex items-start justify-between">
          <p className="text-xs text-slate-500">Merchant Branch:</p>
          <p className="text-xs font-bold text-slate-900 text-right">
            Manhattan Core #01
          </p>
        </div>
        <div className="flex items-start justify-between">
          <p className="text-xs text-slate-500">Region:</p>
          <p className="text-xs font-bold text-slate-900 text-right">
            Northeast US
          </p>
        </div>
        <div className="flex items-start justify-between">
          <p className="text-xs text-slate-500">Currency:</p>
          <p className="text-xs font-bold text-slate-900 text-right">USD ($)</p>
        </div>
      </div>
    </div>
  );
};
