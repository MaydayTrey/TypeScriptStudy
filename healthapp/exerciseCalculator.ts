import parseNumber from "./helperFunctions.ts";

interface exerciseObj {
    periodLength: number,
    trainingDays: number,
    success: boolean,
    rating: number,
    ratingDescription: string,
    target: number,
    average: number
}

export const calculateExercises = (exerciseGoal: number, exerciseArray: number[]): exerciseObj => {
    const sum = exerciseArray.reduce((acc, val) => acc + val, 0);
    const average = sum / exerciseArray.length;
    let success = false;
    let rating = 1;
    const trainingDays = exerciseArray.filter(n => n > 0);
    let ratingDescription = 'You did not reach your goal, better luck next time.';

    if (average >= exerciseGoal) {
        success = true;
    }

    if (success) {
        rating = 3;
        ratingDescription = 'You reached your goal, congratulations!';
    } else if (average > exerciseGoal * 0.7) {
        rating = 2;
        ratingDescription = 'Not too bad, but you need a bit more to hit your goal.';
    }

    return {
        periodLength: exerciseArray.length,
        trainingDays: trainingDays.length,
        success,
        rating,
        ratingDescription,
        target: exerciseGoal,
        average
    };
};

if (process.argv[1] === import.meta.filename) {
    try {
        if (process.argv.length < 4) throw new Error('Not enough arguments');
        const target = parseNumber(process.argv[2]);
        const dailyHours = process.argv.slice(3).map(parseNumber);
        console.log(calculateExercises(target, dailyHours));
    } catch (error: unknown) {
        let errorMessage = 'Something bad happened.';
        if (error instanceof Error) {
            errorMessage += ' Error: ' + error.message;
        }
        console.log(errorMessage);
    }
}
/* 



Specification:
Takes as params an array, then a number as the number of target amount of daily hourse
Utilizing an interface: 
{ 
  periodLength: 7,
  trainingDays: 5,
  success: false,
  rating: 2,
  ratingDescription: 'not too bad but could be better',
  target: 2,
  average: 1.9285714285714286
}

1) How to specify taking an array
2) An interface specifying the requirements of the object 

condition ? expressionIfTrue : expressionIfFalse


----
I ran this by AI to see how they would have structured it differently; 

interface ExerciseResult {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

const calculateExercises = (dailyHours: number[], target: number): ExerciseResult => {
  const periodLength = dailyHours.length;
  const trainingDays = dailyHours.filter(hours => hours > 0).length;
  const total = dailyHours.reduce((sum, hours) => sum + hours, 0);
  const average = total / periodLength;
  const success = average >= target;

  let rating = 1;
  let ratingDescription = 'well short of the target, keep at it';

  if (success) {
    rating = 3;
    ratingDescription = 'target met, great work';
  } else if (average >= target * 0.75) {
    rating = 2;
    ratingDescription = 'not too bad but could be better';
  }

  return {
    periodLength,
    trainingDays,
    success,
    rating,
    ratingDescription,
    target,
    average,
  };
};

console.log(calculateExercises([3, 0, 2, 4.5, 0, 3, 1], 2));

1) They don't perform any operations in the return object. 
2) They don't do a derivative on the trainingDays, they get it once in a variable.
3) overall, better naming of variables. 
4) You don't need to conditional checks on the average, just if you hit your goal or not, but I initially had a metric of perecentile based scoring, so that was just a structure choice.

Overall, pretty decent, I like typescript thusfar. 
*/