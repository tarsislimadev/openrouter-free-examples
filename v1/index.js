import fs from 'fs';

// const model = 'baidu/ernie-5.5-flash-preview:free'
const model = 'openrouter/free'

const apikey = process.env.OPENROUTER_API_KEY
const completions_url = 'https://openrouter.ai/api/v1/chat/completions'

const response = await fetch(completions_url, {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${apikey}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    model,
    messages: [{ role: 'user', content: 'List 3 benefits of local-first software.' }],
    provider: {
      sort: 'throughput' // Options: 'price', 'throughput', or 'latency'
    }
  }),
});

const data = await response.json();
fs.writeFileSync('output.txt', JSON.stringify(data, null, 2));
