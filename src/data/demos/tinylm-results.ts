/** Committed aggregates from TinyLM_lab experiments/reports/phase11/aggregate_500k.json */

export interface TinyLmModelAggregate {
  params: number;
  meanValLoss: number;
  meanValPpl: number;
  stdevValLoss?: number;
  nSeeds: number;
}

export const TINYL_M_EQUAL_TOKEN_BUDGET = 499_712;

export const tinylmEqualToken500k: Record<'S' | 'M' | 'XL', TinyLmModelAggregate> = {
  S: {
    params: 1_428_992,
    meanValLoss: 5.0117,
    meanValPpl: 150.16,
    stdevValLoss: 0.0029,
    nSeeds: 4,
  },
  M: {
    params: 1_825_536,
    meanValLoss: 5.0256,
    meanValPpl: 152.26,
    stdevValLoss: 0.0041,
    nSeeds: 4,
  },
  XL: {
    params: 6_803_456,
    meanValLoss: 4.9716,
    meanValPpl: 144.28,
    stdevValLoss: 0.0157,
    nSeeds: 4,
  },
};

export const tinylmSeedComparisons = {
  xlBetterThanS: '4/4 seeds',
  mWorseThanS: '4/4 seeds',
  note: 'Descriptive comparison only — not a significance test',
} as const;

export const TINYL_M_PART_C_BUDGET = 999_936;

export const tinylmPartC999936Seed42 = {
  budget: TINYL_M_PART_C_BUDGET,
  seed: 42,
  valLoss: {
    S: 4.858,
    M: 4.875,
    XL: 4.806,
  },
} as const;

export const tinylmEqualTokenSeeds = [1, 2, 3, 42] as const;
