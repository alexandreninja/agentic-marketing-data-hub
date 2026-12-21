PRAGMA foreign_keys = ON;

CREATE TABLE campaign (
  id TEXT PRIMARY KEY,
  initiative_id TEXT NOT NULL,
  platform TEXT NOT NULL,
  objective TEXT NOT NULL CHECK (objective IN ('registration','lead','visit','video','engagement')),
  utm_source TEXT NOT NULL,
  utm_medium TEXT NOT NULL,
  utm_campaign TEXT NOT NULL,
  UNIQUE (utm_source, utm_medium, utm_campaign)
);

CREATE TABLE ad (
  id TEXT PRIMARY KEY,
  campaign_id TEXT NOT NULL REFERENCES campaign(id),
  UNIQUE (campaign_id, id)
);

CREATE TABLE observation (
  fact_id TEXT PRIMARY KEY,
  campaign_id TEXT NOT NULL,
  ad_id TEXT NOT NULL,
  day TEXT NOT NULL,
  spend_cents INTEGER NOT NULL CHECK (spend_cents >= 0),
  impressions INTEGER NOT NULL CHECK (impressions >= 0),
  native_clicks INTEGER NOT NULL CHECK (native_clicks BETWEEN 0 AND impressions),
  link_clicks INTEGER CHECK (link_clicks BETWEEN 0 AND native_clicks),
  results INTEGER CHECK (results BETWEEN 0 AND impressions),
  UNIQUE (ad_id, day),
  FOREIGN KEY (campaign_id, ad_id) REFERENCES ad(campaign_id, id)
);

CREATE TABLE conversion_event (
  fact_id TEXT NOT NULL REFERENCES observation,
  person TEXT NOT NULL,
  initiative_id TEXT NOT NULL,
  campaign_ref TEXT,
  utm_source TEXT NOT NULL,
  utm_medium TEXT NOT NULL,
  utm_campaign TEXT NOT NULL
);

CREATE VIEW reconciled_event AS
SELECT o.fact_id, e.person, c.initiative_id, e.campaign_ref IS NOT NULL AS linked
FROM conversion_event e
JOIN observation o ON o.fact_id = e.fact_id
JOIN campaign c ON c.id = o.campaign_id AND c.initiative_id = e.initiative_id
LEFT JOIN campaign u ON (u.utm_source, u.utm_medium, u.utm_campaign)
  = (e.utm_source, e.utm_medium, e.utm_campaign)
WHERE COALESCE(e.campaign_ref, u.id) = c.id;
