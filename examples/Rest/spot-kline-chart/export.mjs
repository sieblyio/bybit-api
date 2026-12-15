import { writeFile } from 'node:fs/promises';
import { RestClientV5 } from 'bybit-api';

const client = new RestClientV5();
const response = await client.getKline({
  category: 'spot',
  symbol: 'BTCUSDT',
  interval: '60',
  limit: 168,
});
if (response.retCode !== 0) throw new Error(response.retMsg);

const { list } = response.result;
if (!list.length) throw new Error('No spot candles returned');

// V5 returns the latest bar first. The last field is turnover in USDT.
const bars = list.slice().reverse().map(([start, open, high, low, close, volume]) => ({
  timestamp: Number(start),
  open: Number(open),
  high: Number(high),
  low: Number(low),
  close: Number(close),
  volume: Number(volume),
  closed: Number(start) + 60 * 60 * 1000 <= response.time,
}));

await writeFile(new URL('./bars.json', import.meta.url), JSON.stringify(bars));
