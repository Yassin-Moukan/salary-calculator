from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from calculator import calculate
from models import DeductionOut, SalaryInput, SalaryOut

app = FastAPI(title="Calculateur Salaire France", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["POST"],
    allow_headers=["Content-Type"],
)


@app.post("/api/calculate", response_model=SalaryOut)
def calculate_salary(body: SalaryInput) -> SalaryOut:
    gross = body.gross_salary if body.period == "monthly" else body.gross_salary / 12
    result = calculate(gross)
    return SalaryOut(
        gross=result.gross,
        net_before_tax=result.net_before_tax,
        net_imposable=result.net_imposable,
        withholding_rate=result.withholding_rate,
        withholding_amount=result.withholding_amount,
        net_after_tax=result.net_after_tax,
        deductions=[
            DeductionOut(
                name=d.name,
                base=d.base,
                rate=d.rate,
                amount=d.amount,
                category=d.category,
            )
            for d in result.deductions
        ],
    )
