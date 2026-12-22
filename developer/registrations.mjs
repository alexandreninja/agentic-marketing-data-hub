// Four synthetic form submissions for the same ad and day.
// Preserve both sources of campaign evidence, even when they disagree.
const fields = {
  ad: 'camp-1-ad-1', day: '2026-01-03', event: 'init-1',
  source: 'meta', medium: 'paid_social', tag: 'demo-camp-1',
};
export const submissions = [
  {...fields, attendee: 'guest-A', referral: 'camp-1'},
  {...fields, attendee: 'guest-A', referral: 'camp-1'},
  {...fields, attendee: 'guest-B', referral: null},
  {...fields, attendee: 'guest-C', referral: 'camp-2'},
];

export function addRegistrations(snapshot, rows = submissions) {
  const facts = new Set(snapshot.facts.map(f => f.factId));
  const events = rows.map(({ad, day, attendee, event, referral, source, medium, tag}) => {
    const factId = ad + ':' + day;
    if (!facts.has(factId)) throw new RangeError('Unknown ad or day');
    const required = [attendee, event, source, medium, tag];
    if (referral !== null) required.push(referral);
    if (required.some(value => typeof value !== 'string' || !value.trim() || value.includes('/'))) {
      throw new TypeError('Expected a non-empty key without slashes or an explicit null referral');
    }
    return {factId, person: attendee, initiativeId: event, campaignRef: referral,
      utm: {source, medium, campaign: tag}};
  });
  return {...snapshot, conversions: [...snapshot.conversions, ...events]};
}
