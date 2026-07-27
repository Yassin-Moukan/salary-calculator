import { useState } from "react";

const CATEGORY_LABELS = {
  retraite: "Retraite & prévoyance",
  chomage: "Chômage & emploi",
  csg_crds: "CSG / CRDS",
};

const CATEGORY_COLORS = {
  retraite: "text-[#818cf8]",
  chomage: "text-[#fb923c]",
  csg_crds: "text-[#34d399]",
};

function fmt(value) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 2,
  }).format(value);
}

export default function BreakdownTable({ deductions }) {
  const [open, setOpen] = useState(false);
  if (!deductions?.length) return null;

  const grouped = deductions.reduce((acc, d) => {
    if (!acc[d.category]) acc[d.category] = [];
    acc[d.category].push(d);
    return acc;
  }, {});

  const total = deductions.reduce((sum, d) => sum + d.amount, 0);

  return (
    <div className="bg-[#1a1d2e] border border-[#2d3148] rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-[#212440] transition-colors"
      >
        <span className="text-sm font-semibold text-[#f1f5f9]">
          Détail des cotisations
        </span>
        <div className="flex items-center gap-3">
          <span className="text-sm text-[#94a3b8]">{fmt(total)} retenus</span>
          <svg
            className={`w-4 h-4 text-[#94a3b8] transition-transform ${open ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {open && (
        <div className="border-t border-[#2d3148]">
          {Object.entries(grouped).map(([cat, items]) => (
            <div key={cat}>
              <div className="px-6 py-2 bg-[#0f1117]">
                <span className={`text-xs font-semibold uppercase tracking-wider ${CATEGORY_COLORS[cat]}`}>
                  {CATEGORY_LABELS[cat]}
                </span>
              </div>
              <table className="w-full">
                <tbody>
                  {items.map((d) => (
                    <tr
                      key={d.name}
                      className="border-t border-[#2d3148] hover:bg-[#212440] transition-colors"
                    >
                      <td className="px-6 py-3 text-sm text-[#f1f5f9]">{d.name}</td>
                      <td className="px-4 py-3 text-sm text-[#94a3b8] text-right whitespace-nowrap">
                        {d.rate} %
                      </td>
                      <td className="px-4 py-3 text-sm text-[#94a3b8] text-right whitespace-nowrap hidden sm:table-cell">
                        base {fmt(d.base)}
                      </td>
                      <td className="px-6 py-3 text-sm font-medium text-[#f1f5f9] text-right whitespace-nowrap">
                        {fmt(d.amount)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}

          {/* Total */}
          <div className="border-t border-[#2d3148] px-6 py-4 flex justify-between items-center bg-[#0f1117]">
            <span className="text-sm font-semibold text-[#f1f5f9]">Total cotisations</span>
            <span className="text-sm font-bold text-[#f87171]">{fmt(total)}</span>
          </div>
        </div>
      )}
    </div>
  );
}
