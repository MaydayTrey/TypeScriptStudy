import express from 'express';
import patientService from '../services/patientService.ts';



const patientsRouter = express.Router();

patientsRouter.get('/', (_req, res) => {
  const data = patientService.getNonSensitiveEntries();
  res.send(data);
});

patientsRouter.post('/', (_req, res) => {
  res.send('Saving.. Not implemented yet');
});

export default patientsRouter;