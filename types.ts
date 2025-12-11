export enum CalculationMode {
  SINGLE_YEAR = 'SINGLE_YEAR',
  CAREER = 'CAREER',
}

export interface MetricValues {
  NC: number;      // Total citations
  H: number;       // H-index
  Hm: number;      // Hm-index (Schreiber)
  NCS: number;     // Single-author citations
  NCSF: number;    // Single or First-author citations
  NCSFL: number;   // Single, First, or Last-author citations
}

export interface MetricConstants {
  NC: number;
  H: number;
  Hm: number;
  NCS: number;
  NCSF: number;
  NCSFL: number;
}

export interface TermResult {
  raw: number;
  logVal: number; // LN(Value + 1)
  maxLog: number;
  score: number;  // Term result
  label: string;
  description: string;
}

export interface CalculationResult {
  terms: { [key in keyof MetricValues]: TermResult };
  totalScore: number;
}