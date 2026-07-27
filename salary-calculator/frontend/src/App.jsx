import { useState } from "react";
import { calculateSalary } from "./api";
import SalaryForm from "./components/SalaryForm";
import ResultSummary from "./components/ResultSummary";
import BreakdownTable from "./components/BreakdownTable";

export default function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSubmit(params) {
    setLoading(true);
    setError(null);
    try {
      const data = await calculateSalary(params);
      setResult(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0f1117] text-[#f1f5f9] font-sans">
      {/* Header */}
      <header className="border-b border-[#2d3148] px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#6366f1] flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-base font-semibold text-[#f1f5f9] leading-none">
              Calculateur de salaire
            </h1>
            <p className="text-xs text-[#94a3b8] mt-0.5">
              Brut → Net → Net après impôts · France 2025
            </p>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-8 items-start">
          {/* Colonne gauche : formulaire */}
          <div className="flex flex-col gap-4">
            <SalaryForm onSubmit={handleSubmit} loading={loading} />
            {error && (
              <div className="bg-[#2d1a1a] border border-[#7f1d1d] rounded-xl px-4 py-3 text-sm text-[#f87171]">
                {error}
              </div>
            )}
          </div>

          {/* Colonne droite : résultats */}
          <div className="flex flex-col gap-6">
            {result ? (
              <>
                <ResultSummary result={result} />
                <BreakdownTable deductions={result.deductions} gross={result.gross} />
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <div className="w-16 h-16 rounded-full bg-[#1a1d2e] border border-[#2d3148] flex items-center justify-center mb-4">
                  <svg className="w-7 h-7 text-[#6366f1]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-[#94a3b8] text-sm">
                  Saisis un salaire brut pour voir le résultat
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
