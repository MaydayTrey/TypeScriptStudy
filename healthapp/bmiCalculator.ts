import parseNumber from './helperFunctions.ts';

export const calculateBmi = (height: number, weight: number): string => {
    const bmi = (weight / height ** 2) * 10000;
    if (bmi < 18.5)
        return 'Underweight range.';
    if (bmi < 24.9)
        return 'Normal range';
    if (bmi < 30)
        return 'Overweight range';
    return 'Obese range';
};


if (process.argv[1] === import.meta.filename) {
    try {
        if (process.argv.length < 4) throw new Error('Not enough arguments');
        if (process.argv.length > 4) throw new Error('Too many arguments');

        const height = parseNumber(process.argv[2]);
        const weight = parseNumber(process.argv[3]);

        console.log(calculateBmi(height, weight));
    } catch (error: unknown) {
        let errorMessage = 'Something bad happened.';
        if (error instanceof Error) {
            errorMessage += ' Error: ' + error.message;
        }
        console.log(errorMessage);
    }
}
/* 
Formula for BMI:

weight in (KG/Height in CM **2) * 10,000
Range:
Underweight - less than 18.5
Normal - 18.5-->24.9
Overweight: 25 - 29.9
Obese > 30


case/switch:
switch(op) {
    case 'multiply':
      return a * b;
    case 'divide':
      if (b === 0) throw new Error('Can\'t divide by 0!');
      return a / b;
    case 'add':
      return a + b;
    default:
      throw new Error('Operation is not multiply, add or divide!');
*/