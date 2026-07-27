from pydantic import BaseModel, Field


class SalaryInput(BaseModel):
    gross_salary: float = Field(..., gt=0, description="Salaire brut mensuel en euros")
    period: str = Field("monthly", pattern="^(monthly|annual)$")


class DeductionOut(BaseModel):
    name: str
    base: float
    rate: float
    amount: float
    category: str


class SalaryOut(BaseModel):
    gross: float
    net_before_tax: float
    net_imposable: float
    withholding_rate: float
    withholding_amount: float
    net_after_tax: float
    deductions: list[DeductionOut]
