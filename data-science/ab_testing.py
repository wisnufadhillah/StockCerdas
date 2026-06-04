from pathlib import Path
import json

import pandas as pd
from scipy import stats

from streamlit_data import load_csv_or_sample


BASE_DIR = Path(__file__).resolve().parent
DATA_PATH = BASE_DIR / "retail_cleaned.csv"
REPORT_PATH = BASE_DIR / "ab_testing_report.json"


def normalize_discount(value: object) -> str:
    text = str(value).strip().lower()
    if text in {"ya", "yes", "true", "1", "discount"}:
        return "discount"
    return "no_discount"


def run_discount_ab_test(data: pd.DataFrame) -> dict:
    required_columns = {"Discount_Applied", "Estimated_Product_Price_IDR"}
    missing_columns = required_columns.difference(data.columns)
    if missing_columns:
        raise ValueError(f"Kolom wajib tidak tersedia: {sorted(missing_columns)}")

    prepared = data.copy()
    prepared["ab_group"] = prepared["Discount_Applied"].apply(normalize_discount)
    prepared["transaction_value"] = pd.to_numeric(
        prepared["Estimated_Product_Price_IDR"], errors="coerce"
    )
    prepared = prepared.dropna(subset=["transaction_value", "ab_group"])

    group_a = prepared.loc[prepared["ab_group"] == "no_discount", "transaction_value"]
    group_b = prepared.loc[prepared["ab_group"] == "discount", "transaction_value"]

    if len(group_a) < 2 or len(group_b) < 2:
        raise ValueError("A/B testing membutuhkan minimal 2 data pada setiap grup.")

    t_statistic, p_value = stats.ttest_ind(group_b, group_a, equal_var=False)
    alpha = 0.05

    return {
        "hypothesis": "Diskon meningkatkan rata-rata nilai transaksi dibanding transaksi tanpa diskon.",
        "group_a": "no_discount",
        "group_b": "discount",
        "metric": "Estimated_Product_Price_IDR",
        "method": "Welch independent two-sample t-test",
        "alpha": alpha,
        "sample_size_group_a": int(len(group_a)),
        "sample_size_group_b": int(len(group_b)),
        "mean_group_a": float(group_a.mean()),
        "mean_group_b": float(group_b.mean()),
        "t_statistic": float(t_statistic),
        "p_value": float(p_value),
        "is_significant": bool(p_value < alpha),
        "conclusion": (
            "Perbedaan rata-rata transaksi signifikan secara statistik."
            if p_value < alpha
            else "Belum ada bukti statistik yang cukup bahwa diskon mengubah rata-rata nilai transaksi."
        ),
    }


def main() -> None:
    data = load_csv_or_sample(DATA_PATH, "cleaned")
    report = run_discount_ab_test(data)
    REPORT_PATH.write_text(json.dumps(report, indent=2), encoding="utf-8")
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
