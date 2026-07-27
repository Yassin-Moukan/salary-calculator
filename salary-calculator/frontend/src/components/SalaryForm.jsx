import { useState } from "react";

export default function SalaryForm({ onSubmit, loading }) {
  const [gross, setGross] = useState("");
  const [period, setPeriod] = useState("monthly");

  function handleSubmit(e) {
    e.preventDefault();
    const value = parseFloat(gross);
    if (!value || value <= 0) return;
    onSubmit({ grossSalary: value, period });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#1a1d2e] border border-[#2d3148] rounded-2xl p-8 flex flex-col gap-6"
    >
      <div>
        <h2 className="text-xl font-semibold text-[#f1f5f9] mb-1">
          Salaire brut
        </h2>
        <p className="text-sm text-[#94a3b8]">
          Cadre — secteur privé — France 2025
        </p>
      </div>

      {/* Toggle mensuel / annuel */}
      <div className="flex bg-[#0f1117] rounded-lg p-1 w-fit">
        {["monthly", "annual"].map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPeriod(p)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${
              period === p
                ? "bg-[#6366f1] text-white"
                : "text-[#94a3b8] hover:text-[#f1f5f9]"
            }`}
          >
            {p === "monthly" ? "Mensuel" : "Annuel"}
          </button>
        ))}
      </div>

      {/* Input montant */}
      <div className="relative">
        <input
          type="number"
          value={gross}
          onChange={(e) => setGross(e.target.value)}
          placeholder={period === "monthly" ? "ex : 4 500" : "ex : 54 000"}
          min="1"
          step="any"
          required
          className="w-full bg-[#0f1117] border border-[#2d3148] rounded-xl px-5 py-4 text-2xl font-semibold text-[#f1f5f9] placeholder:text-[#2d3148] focus:outline-none focus:border-[#6366f1] transition-colors pr-14"
        />
        <span className="absolute right-5 top-1/2 -translate-y-1/2 text-[#94a3b8] text-lg font-medium">
          €
        </span>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#6366f1] hover:bg-[#4f52d4] disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl transition-colors text-base"
      >
        {loading ? "Calcul en cours…" : "Calculer"}
      </button>
    </form>
  );
}
