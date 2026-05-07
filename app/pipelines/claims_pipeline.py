from pyspark.sql.functions import col, avg, count, when
from app.utils.spark_session import get_spark_session


def run_claims_pipeline():

    spark = get_spark_session()

    df = spark.read.csv(
        "data/raw/claims.csv",
        header=True,
        inferSchema=True
    )

    df.show()

    summary_df = (
        df.groupBy("provider")
        .agg(
            count("*").alias("total_claims"),
            avg("amount").alias("avg_claim_amount"),
            avg(
                when(col("status") == "PAID", col("days_to_pay"))
            ).alias("avg_payment_days")
        )
    )

    summary_df.show()

    summary_data = summary_df.collect()

    print("\n=== PROVIDER SUMMARY ===\n")

    for row in summary_data:
        print(row)

if __name__ == "__main__":
    run_claims_pipeline()