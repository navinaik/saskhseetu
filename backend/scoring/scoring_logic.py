from dataclasses import dataclass
from decimal import Decimal


INCOME_BANDS = ("<2L", "2-5L", "5-10L", ">10L")


@dataclass(frozen=True)
class ScoreResult:
    score: int
    reason_codes: list[str]


def clamp_score(score):
    return max(0, min(100, round(score)))


def calculate_score(land_area_acres, repayment_history_score, annual_income_band):
    """Deterministic rule-based scoring required by the assignment."""
    land_area = Decimal(str(land_area_acres))
    repayment_score = Decimal(str(repayment_history_score))

    score = Decimal("50")
    reason_codes = []

    if repayment_score >= 80:
        score += 30
        reason_codes.append("good_repayment")
    elif repayment_score >= 50:
        score += 15
        reason_codes.append("average_repayment")
    else:
        score -= 10
        reason_codes.append("poor_repayment")

    if land_area > 5:
        score += 10
        reason_codes.append("large_landholding")
    elif land_area >= 2:
        score += 5
        reason_codes.append("medium_landholding")
    else:
        score -= 5
        reason_codes.append("small_landholding")

    income_scores = {
        ">10L": (10, "high_income_band"),
        "5-10L": (7, "mid_income_band"),
        "2-5L": (4, "low_mid_income_band"),
        "<2L": (-5, "low_income_band"),
    }
    income_delta, income_reason = income_scores[annual_income_band]
    score += income_delta
    reason_codes.append(income_reason)

    return ScoreResult(score=clamp_score(score), reason_codes=reason_codes[:3])
