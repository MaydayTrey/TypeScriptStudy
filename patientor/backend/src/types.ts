import type { z } from 'zod';
import type { NewPatientSchema } from './utils.ts';

export interface Diagnosis {
    code: string,
    name: string,
    latin?: string
};

// Exercise 14: gender as a const object.
// The object exists at runtime, so its values can be used to validate input.
// The type below is generated from it, so the two can never drift apart.
export const Gender = {
    Male: 'male',
    Female: 'female',
    Other: 'other',
} as const;

// 'male' | 'female' | 'other'
export type Gender = typeof Gender[keyof typeof Gender];

// Exercise 15: the Zod schema in utils.ts is the single source for this type.
// A NewPatient is what the client sends: every field except id.
export type NewPatient = z.infer<typeof NewPatientSchema>;

// A stored patient is a NewPatient plus the id the server generates.
export interface Patient extends NewPatient {
    id: string
};

export type NonSensitivePatient = Omit<Patient, 'ssn'>;
