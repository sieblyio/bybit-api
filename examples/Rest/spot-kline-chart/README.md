# Inspect the latest hourly spot candles

Copy the two files in this directory to an empty folder outside the checkout.
With Node.js 22.12+ run the following there. No API credentials are required.

```sh
npm init -y
npm install vite@6 bybit-api https://github.com/OpenByteInc/dinger-charts/releases/download/v0.1.0/dinger-charts-0.1.0.tgz
node export.mjs
npx vite
```

Open the local URL in a WebGL 2 browser. Uncheck **Completed hours only**
to include the most recent in-progress candle if one was returned. Re-run
`node export.mjs` to refresh the snapshot. This overwrites the local `bars.json`.

The public V5 request runs in Node. The browser only needs the exported
data. The example reverses the newest-first response and compares each
hour's end with Bybit's response time. For this spot pair the sixth field
is volume in BTC and the seventh is turnover in USDT. Dinger Charts
estimates the distribution by price from the hourly totals.
