import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import fetch from 'node-fetch';

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const PROFILE_URL = process.env.PROFILE_URL || 'http://localhost:4001';
const TRENDS_URL = process.env.TRENDS_URL || 'http://localhost:5001';
const RECS_URL = process.env.RECS_URL || 'http://localhost:5002';
const ADAPTIVE_URL = process.env.ADAPTIVE_URL || 'http://localhost:5003';
const NOTIFY_URL = process.env.NOTIFY_URL || 'http://localhost:4002';

app.get('/health', (_req, res) => res.json({ ok: true }));

function makeProxy(baseUrl) {
	return async (req, res) => {
		const url = baseUrl + req.url;
		const hasBody = ['POST','PUT','PATCH','DELETE'].includes(req.method);
		const r = await fetch(url, {
			method: req.method,
			headers: { 'content-type': 'application/json' },
			body: hasBody ? JSON.stringify(req.body) : undefined
		});
		const data = await r.text();
		res.status(r.status).type(r.headers.get('content-type') || 'application/json').send(data);
	};
}

app.use('/api/profile', makeProxy(PROFILE_URL));
app.use('/api/trends', makeProxy(TRENDS_URL));
app.use('/api/recommendations', makeProxy(RECS_URL));
app.use('/api/learning', makeProxy(ADAPTIVE_URL));
app.use('/api/notify', makeProxy(NOTIFY_URL));

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Gateway listening on ${port}`));
