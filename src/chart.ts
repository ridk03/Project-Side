import { z } from 'zod';

export const chartSchema = z.object({
  title: z.string().min(1).max(54),
  subtitle: z.string().max(80),
  unit: z.string().max(24),
  bars: z.array(z.object({
    label: z.string().min(1).max(22),
    value: z.number().finite().int().min(0).max(999999999),
  })).length(5),
});
export type ChartProps = z.infer<typeof chartSchema>;

export function chartMax(values: number[]): number {
  const max = Math.max(0, ...values);
  if (max === 0) return 10;
  const step = Math.pow(10, Math.floor(Math.log10(max))) / 2;
  return Math.ceil(max / step) * step;
}

export function formatValue(value: number): string {
  return new Intl.NumberFormat('id-ID').format(value);
}
