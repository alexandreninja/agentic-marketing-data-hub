import {generate} from '../data/generate.mjs';
import {addRegistrations} from './registrations.mjs';

// The HTML build and local API share this switch. Rebuild and restart after editing it.
const includeRegistrations = false;

export function getSnapshot() {
  const baseline = generate();
  return includeRegistrations ? addRegistrations(baseline) : baseline;
}
