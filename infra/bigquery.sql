-- Reference template. Replace the identifiers with validated environment values.
CREATE TABLE IF NOT EXISTS `PROJECT_ID.SILVER_DATASET.ad_daily` (
  fact_id STRING NOT NULL,
  campaign_id STRING NOT NULL,
  ad_id STRING NOT NULL,
  day DATE NOT NULL,
  objective STRING NOT NULL,
  spend_cents INT64 NOT NULL,
  impressions INT64 NOT NULL,
  native_clicks INT64 NOT NULL,
  results INT64
)
PARTITION BY day CLUSTER BY campaign_id, objective;

CREATE OR REPLACE VIEW `PROJECT_ID.GOLD_DATASET.daily_results_by_objective` AS
SELECT day, objective, SUM(spend_cents) AS spend_cents,
  IF(COUNT(results) = COUNT(*), SUM(results), NULL) AS results,
  IF(COUNT(results) = COUNT(*), SAFE_DIVIDE(SUM(spend_cents), SUM(results)), NULL) AS cpr_cents
FROM `PROJECT_ID.SILVER_DATASET.ad_daily`
GROUP BY day, objective;
