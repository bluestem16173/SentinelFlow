from pyspark.sql import SparkSession
import os


def get_spark_session():

    os.environ["PYSPARK_PYTHON"] = "python"

    spark = (
        SparkSession.builder
        .appName("RevenueFlowAI")
        .master("local[*]")
        .config("spark.driver.host", "localhost")
        .config("spark.sql.shuffle.partitions", "4")
        .config(
            "spark.hadoop.fs.file.impl",
            "org.apache.hadoop.fs.LocalFileSystem"
        )
        .config(
            "spark.hadoop.fs.AbstractFileSystem.file.impl",
            "org.apache.hadoop.fs.local.LocalFs"
        )
        .getOrCreate()
    )

    spark.sparkContext.setLogLevel("ERROR")

    return spark