import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/smartcareer';
await mongoose.connect(mongoUri);

const UserSchema = new mongoose.Schema({
	name: String,
	email: String,
	major: String,
	interests: [String],
	skills: [String]
}, { timestamps: true });

const User = mongoose.model('User', UserSchema);

app.get('/health', (_req, res) => res.json({ ok: true }));

app.post('/users', async (req, res) => {
	const user = await User.create(req.body);
	res.status(201).json(user);
});

app.get('/users/:id', async (req, res) => {
	const user = await User.findById(req.params.id);
	if (!user) return res.status(404).json({ message: 'Not found' });
	res.json(user);
});

const port = process.env.PORT || 4001;
app.listen(port, () => console.log(`Profile service listening on ${port}`));
