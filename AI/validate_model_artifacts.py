from pathlib import Path
import json


BASE_DIR = Path(__file__).resolve().parent
ARTIFACTS_DIR = BASE_DIR / "artifacts"


def load_json(path: Path):
    with path.open("r", encoding="utf-8") as file:
        return json.load(file)


def validate_artifacts() -> dict:
    evaluation = load_json(ARTIFACTS_DIR / "evaluation_report.json")
    feature_columns = load_json(ARTIFACTS_DIR / "feature_columns.json")
    target_column = evaluation.get("target_column", "Qty_Sold")

    leakage_detected = target_column in feature_columns
    feature_count_matches = evaluation.get("feature_count") == len(feature_columns)
    r2_passed = bool(evaluation.get("meets_r2_85_percent"))
    mae_passed = bool(evaluation.get("meets_mae_scaled_0_02"))

    result = {
        "target_column": target_column,
        "feature_count": len(feature_columns),
        "feature_count_matches_evaluation_report": feature_count_matches,
        "target_column_in_features": leakage_detected,
        "data_leakage_check_passed": not leakage_detected,
        "r2_percent": evaluation.get("r2_percent"),
        "mae_scaled": evaluation.get("mae_scaled"),
        "meets_r2_85_percent": r2_passed,
        "meets_mae_scaled_0_02": mae_passed,
        "performance_check_passed": r2_passed,
        "performance_note": (
            "R2 sudah memenuhi batas 85%; MAE scaled belum memenuhi 0.02."
            if r2_passed and not mae_passed
            else "Cek evaluation_report.json untuk detail metrik."
        ),
    }

    if leakage_detected:
        raise AssertionError(f"Data leakage: target column `{target_column}` ada di feature_columns.json")
    if not feature_count_matches:
        raise AssertionError("feature_count di evaluation_report.json tidak sama dengan jumlah feature_columns.json")
    if not r2_passed:
        raise AssertionError("R2 model belum memenuhi batas minimum 85%")

    return result


def main() -> None:
    result = validate_artifacts()
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
