import pandas as pd


def export_excel(df):
    df.to_excel(
        "uploads/report.xlsx",
        index=False
    )

    return "uploads/report.xlsx"