function fmt(value) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 2,
  }).format(value);
}

function Card({ label, value, accent = false, sub }) {
  return (
    <div className="bg-[#1a1d2e] border border-[#2d3148] rounded-2xl p-6 flex flex-col gap-1">
      <span className="text-xs uppercase tracking-widest text-[#94a3b8] font-medium">
        {label}
      </span>
      <span
        className={`text-3xl font-bold ${accent ? "text-[#22d3ee]" : "text-[#f1f5f9]"}`}
      >
        {value}
      </span>
      {sub && <span className="text-sm text-[#94a3b8] mt-1">{sub}</span>}
    </div>
  );
}

export default function ResultSummary({ result }) {
  if (!result) return null;

  return (
    <div className="flex flex-col gap-4">
      <Card label="Net avant impôts" value={fmt(result.net_before_tax)} />
      <div className="grid grid-cols-2 gap-4">
        <Card
          label="Taux neutre PAS"
          value={`${result.withholding_rate} %`}
          sub={`Retenu : ${fmt(result.withholding_amount)}`}
        />
        <Card
          label="Net après impôts"
          value={fmt(result.net_after_tax)}
          accent
        />
      </div>
      <p className="text-xs text-[#94a3b8] text-center">
        Base imposable : {fmt(result.net_imposable)} — Taux neutre DGFiP 2025
      </p>
    </div>
  );
}
