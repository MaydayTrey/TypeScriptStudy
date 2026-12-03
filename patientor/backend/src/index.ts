import express from 'express';
import cors from 'cors';
import diagnosesRouter from './routes/diagnosesRouter.ts';
import patientsRouter from './routes/patientsRouter.ts';

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3001;

app.get('/api/ping', (_req, res) => {
    console.log('someone pinged here');
    res.send('pong');
});

//Mounts the router onto the endpoint /api/diagnoses
app.use('/api/diagnoses', diagnosesRouter);
app.use('/api/patients', patientsRouter);

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});

