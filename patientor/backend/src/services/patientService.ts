import patients from '../../data/patientsData.ts';
import type { NonSensitivePatient } from '../types.ts';
//We will need to do the filtering in the data I suppose to do an Omit 

//This code is genually confusing; is this saying diagnosis is of type Diagnosis, but an array, which is equal to our import? Confusing.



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

export default {
    getNonSensitiveEntries
};

