WITH scoped AS (
  SELECT o.*, c.objective FROM observation o JOIN campaign c ON c.id = o.campaign_id
  WHERE o.day BETWEEN :start AND :end
    AND (:platform IS NULL OR :platform = c.platform)
    AND (:objective IS NULL OR :objective = c.objective)
),
pair AS (
  SELECT e.person, e.initiative_id, MAX(e.linked) AS linked
  FROM reconciled_event e JOIN scoped s ON s.fact_id = e.fact_id
  WHERE s.objective IN ('registration', 'lead')
  GROUP BY e.person, e.initiative_id
),
lead_spend AS (
  SELECT SUM(s.spend_cents) AS paid,
    SUM(CASE WHEN EXISTS (
      SELECT 1 FROM reconciled_event e WHERE e.fact_id = s.fact_id AND e.linked
    ) THEN s.spend_cents ELSE 0 END) AS paired
  FROM scoped s WHERE s.objective IN ('registration', 'lead')
),
delivery AS (
  SELECT COUNT(*) AS observations, SUM(spend_cents) AS spend,
    SUM(impressions) AS imp, SUM(native_clicks) AS native,
    CASE WHEN COUNT(link_clicks) = COUNT(*) THEN SUM(link_clicks) END AS clicks,
    CASE WHEN COUNT(DISTINCT objective) = 1 AND COUNT(results) = COUNT(*) THEN SUM(results) END AS result
  FROM scoped
),
leads AS (
  SELECT CASE WHEN paid IS NOT NULL THEN (SELECT COUNT(*) FROM pair) END AS total,
    CASE WHEN paid IS NOT NULL THEN (SELECT COUNT(*) FROM pair WHERE linked) END AS linked,
    paired, paid
  FROM lead_spend
)
SELECT d.*, l.total AS leads, l.linked AS leadsLinked, l.total - l.linked AS leadsAdditional,
  1.0 * d.spend / NULLIF(d.result, 0) AS cpr,
  l.paired AS cplLinkedInvestment, l.paid AS cplConsolidatedInvestment,
  1.0 * l.paired / NULLIF(l.linked, 0) AS cpl,
  1.0 * l.paid / NULLIF(l.total, 0) AS cplConsolidated
FROM delivery d CROSS JOIN leads l;
