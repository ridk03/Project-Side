import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chartMax, chartSchema, formatValue} from '../src/chart.ts';
import sample from '../examples/chart.json' with {type:'json'};

test('sample props are valid', () => assert.equal(chartSchema.safeParse(sample).success, true));
test('requires five bars and non-negative integers', () => {
  assert.equal(chartSchema.safeParse({...sample, bars: sample.bars.slice(0, 4)}).success, false);
  assert.equal(chartSchema.safeParse({...sample, bars: sample.bars.map((b,i) => i === 0 ? {...b,value:-1}:b)}).success, false);
});
test('chart scale supports zero, small, and large values', () => {
  for (const values of [[0,0],[1,2],[32,80],[999999999]]) {
    const scale = chartMax(values);
    assert.ok(scale > 0 && scale >= Math.max(...values));
  }
});
test('Indonesian number formatting', () => assert.equal(formatValue(12345),'12.345'));
