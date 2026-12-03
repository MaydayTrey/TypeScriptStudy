import { v1 as uuid } from 'uuid';
import patients from '../../data/patientsData.ts';
import type { NewPatient, NonSensitivePatient, Patient } from '../types.ts';

// The return type says "no ssn". The map is what removes it from the data:
// each new object is built from only the fields listed here.
const getNonSensitiveEntries = (): NonSensitivePatient[] => {
  return patients.map(({ id, name, dateOfBirth, gender, occupation }) => 
    ({
        id,
        name,
        dateOfBirth,
        gender,
        occupation
  }));
};

// Exercise 13: the client sends a patient without an id, the server adds one.
const addPatient = (entry: NewPatient): Patient => {
  const newPatient: Patient = {
    id: uuid(),
    ...entry
  };

  patients.push(newPatient);
  return newPatient;
};

export default {
    getNonSensitiveEntries,
    addPatient
};
