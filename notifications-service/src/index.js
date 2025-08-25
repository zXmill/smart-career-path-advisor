import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (_req, res) => res.json({ ok: true }));

app.post('/send', (req, res) => {
	const { to, subject, message } = req.body;
	console.log('Send notification', { to, subject, message });
	res.json({ delivered: true });
});

const port = process.env.PORT || 4002;
app.listen(port, () => console.log(`Notifications service listening on ${port}`));
