import { CalculationMode, MetricConstants } from './types';

// Constants derived from the user provided "2025 data" screenshot
// These represent the maxlog(denominator) values.

export const SINGLE_YEAR_CONSTANTS: MetricConstants = {
  NC: 11.350,
  H: 4.605,
  Hm: 3.784,
  NCS: 9.754,
  NCSF: 10.887,
  NCSFL: 11.018,
};

export const CAREER_CONSTANTS: MetricConstants = {
  NC: 13.355,
  H: 5.753,
  Hm: 4.934,
  NCS: 12.124,
  NCSF: 12.608,
  NCSFL: 12.937,
};

export const METRIC_LABELS: Record<keyof MetricConstants, { label: string; description: string }> = {
  NC: { label: 'NC', description: 'Total Citations' },
  H: { label: 'H', description: 'H-index' },
  Hm: { label: 'Hm', description: 'Hm-index (Co-authorship adjusted)' },
  NCS: { label: 'NCS', description: 'Citations (Single Author)' },
  NCSF: { label: 'NCSF', description: 'Citations (Single or First Author)' },
  NCSFL: { label: 'NCSFL', description: 'Citations (Single, First, or Last)' },
};