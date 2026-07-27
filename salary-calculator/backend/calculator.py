from dataclasses import dataclass

# PASS 2025: 47 100 € / an → 3 925 € / mois
PASS_MONTHLY = 3_925.0

# Barème taux neutre PAS 2025 (DGFiP) — (plafond net imposable mensuel, taux)
# Si net imposable <= plafond → taux appliqué
TAUX_NEUTRE = [
    (1_527, 0.000),
    (1_596, 0.005),
    (1_668, 0.013),
    (1_741, 0.021),
    (1_864, 0.029),
    (2_012, 0.037),
    (2_213, 0.044),
    (2_464, 0.052),
    (2_770, 0.064),
    (3_126, 0.075),
    (3_543, 0.093),
    (4_026, 0.108),
    (4_664, 0.126),
    (5_420, 0.144),
    (6_573, 0.163),
    (7_983, 0.184),
    (10_065, 0.208),
    (13_818, 0.240),
    (21_262, 0.280),
    (40_183, 0.330),
    (86_341, 0.380),
    (float("inf"), 0.430),
]


@dataclass
class Deduction:
    name: str
    base: float
    rate: float        # en pourcentage (ex: 6.90)
    amount: float
    category: str


@dataclass
class SalaryResult:
    gross: float
    net_before_tax: float
    net_imposable: float
    withholding_rate: float   # en pourcentage
    withholding_amount: float
    net_after_tax: float
    deductions: list[Deduction]


def _round2(value: float) -> float:
    return round(value, 2)


def _get_taux_neutre(net_imposable: float) -> float:
    for plafond, taux in TAUX_NEUTRE:
        if net_imposable <= plafond:
            return taux
    return 0.430


def calculate(gross: float) -> SalaryResult:
    """Calcule brut → net → net après impôts pour un cadre du secteur privé (CDI, 2025)."""

    # Assiettes
    tranche1 = min(gross, PASS_MONTHLY)                     # T1 : ≤ 1 PASS
    tranche2 = max(0.0, min(gross, 8 * PASS_MONTHLY) - PASS_MONTHLY)  # T2 : entre 1 et 8 PASS
    assiette_csg = gross * 0.9825                            # abattement 1.75% frais pro

    deductions: list[Deduction] = [
        Deduction(
            name="Assurance vieillesse (plafonnée)",
            base=_round2(tranche1),
            rate=6.90,
            amount=_round2(tranche1 * 0.069),
            category="retraite",
        ),
        Deduction(
            name="Assurance vieillesse (déplafonnée)",
            base=_round2(gross),
            rate=0.40,
            amount=_round2(gross * 0.004),
            category="retraite",
        ),
        Deduction(
            name="Retraite complémentaire AGIRC-ARRCO T1",
            base=_round2(tranche1),
            rate=3.15,
            amount=_round2(tranche1 * 0.0315),
            category="retraite",
        ),
        Deduction(
            name="Retraite complémentaire AGIRC-ARRCO T2",
            base=_round2(tranche2),
            rate=8.64,
            amount=_round2(tranche2 * 0.0864),
            category="retraite",
        ),
        Deduction(
            name="CEG T1 (Contribution d'Équilibre Général)",
            base=_round2(tranche1),
            rate=0.86,
            amount=_round2(tranche1 * 0.0086),
            category="retraite",
        ),
        Deduction(
            name="CEG T2 (Contribution d'Équilibre Général)",
            base=_round2(tranche2),
            rate=1.08,
            amount=_round2(tranche2 * 0.0108),
            category="retraite",
        ),
        Deduction(
            name="CET (Contribution d'Équilibre Technique)",
            base=_round2(min(gross, 8 * PASS_MONTHLY)),
            rate=0.14,
            amount=_round2(min(gross, 8 * PASS_MONTHLY) * 0.0014),
            category="retraite",
        ),
        Deduction(
            name="APEC (cadres)",
            base=_round2(min(gross, 4 * PASS_MONTHLY)),
            rate=0.024,
            amount=_round2(min(gross, 4 * PASS_MONTHLY) * 0.00024),
            category="chomage",
        ),
        Deduction(
            name="CSG déductible",
            base=_round2(assiette_csg),
            rate=6.80,
            amount=_round2(assiette_csg * 0.068),
            category="csg_crds",
        ),
        Deduction(
            name="CSG non déductible",
            base=_round2(assiette_csg),
            rate=2.40,
            amount=_round2(assiette_csg * 0.024),
            category="csg_crds",
        ),
        Deduction(
            name="CRDS",
            base=_round2(assiette_csg),
            rate=0.50,
            amount=_round2(assiette_csg * 0.005),
            category="csg_crds",
        ),
    ]

    total_deductions = sum(d.amount for d in deductions)
    net_before_tax = _round2(gross - total_deductions)

    # Le net imposable réintègre CSG non déductible + CRDS (non déductibles du revenu imposable)
    csg_non_deductible = next(d.amount for d in deductions if d.name == "CSG non déductible")
    crds = next(d.amount for d in deductions if d.name == "CRDS")
    net_imposable = _round2(net_before_tax + csg_non_deductible + crds)

    taux = _get_taux_neutre(net_imposable)
    withholding_amount = _round2(net_imposable * taux)
    net_after_tax = _round2(net_imposable - withholding_amount)

    return SalaryResult(
        gross=_round2(gross),
        net_before_tax=net_before_tax,
        net_imposable=net_imposable,
        withholding_rate=round(taux * 100, 1),
        withholding_amount=withholding_amount,
        net_after_tax=net_after_tax,
        deductions=deductions,
    )
