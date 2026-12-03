import { z } from 'zod';
import { Gender } from './types.ts';

// Exercise 15: a schema is a runtime description of a shape.
// NewPatientSchema.parse(value) checks an unknown value against it and
// returns the value correctly typed, or throws a ZodError saying what was wrong.
// Fields the schema does not list are dropped from the result.
export const NewPatientSchema = z.object({
    name: z.string().min(1),
    dateOfBirth: z.iso.date(),
    ssn: z.string().min(1),
    gender: z.enum(Gender),
    occupation: z.string().min(1),
});
