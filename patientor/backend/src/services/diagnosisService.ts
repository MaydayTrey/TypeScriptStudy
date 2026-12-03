import diagnoses from '../../data/diagnosesData.ts';

//This code is genually confusing; is this saying diagnosis is of type Diagnosis, but an array, which is equal to our import? Confusing.



const getDiagnoses = () => {
    return diagnoses;
};

const addDiagnosis = () => {
    return null;
};

export default {
    getDiagnoses,
    addDiagnosis
};