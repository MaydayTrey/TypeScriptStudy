import express, { type NextFunction, type Request, type Response } from 'express';
import { z } from 'zod';
import patientService from '../services/patientService.ts';
import { NewPatientSchema } from '../utils.ts';
import type { NewPatient, NonSensitivePatient, Patient } from '../types.ts';

const patientsRouter = express.Router();

// Middleware that validates the body of a POST before the route handler runs.
// If the body is not a valid new patient, parse throws, and next(error)
// hands the error to the error-handling middleware at the bottom of this file.
// The parsed result replaces the body, so any field the schema does not list
// is gone before the route handler sees it.
const newPatientParser = (req: Request, _res: Response, next: NextFunction) => {
  try {
    req.body = NewPatientSchema.parse(req.body);
    next();
  } catch (error: unknown) {
    next(error);
  }
};

// Error-handling middleware: Express recognizes it by its four parameters.
const errorMiddleware = (error: unknown, _req: Request, res: Response, next: NextFunction) => {
  if (error instanceof z.ZodError) {
    res.status(400).send({ error: error.issues });
  } else {
    next(error);
  }
};

patientsRouter.get('/', (_req, res: Response<NonSensitivePatient[]>) => {
  const data = patientService.getNonSensitiveEntries();
  res.send(data);
});

// By the time this handler runs, newPatientParser has checked the body,
// so the third type parameter of Request can state that req.body is a NewPatient.
patientsRouter.post('/', newPatientParser, (req: Request<unknown, unknown, NewPatient>, res: Response<Patient>) => {
  const addedPatient = patientService.addPatient(req.body);
  res.json(addedPatient);
});

patientsRouter.use(errorMiddleware);

export default patientsRouter;
