import express from 'express';
import diagnosisService from '../services/diagnosisService.ts';



const diagnosesRouter = express.Router();

diagnosesRouter.get('/', (_req, res) => {
  const data = diagnosisService.getDiagnoses();
  res.send(data);
});

diagnosesRouter.post('/', (_req, res) => {
  res.send('Saving.. Not implemented yet');
});

export default diagnosesRouter;