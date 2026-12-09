import { z } from 'zod';
export const comparisonOutputs = { plan_toolset: z.record(z.string(), z.json()) };
