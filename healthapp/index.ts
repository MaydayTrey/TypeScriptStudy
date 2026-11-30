import express from "express";
import parseNumber from "./helperFunctions.ts";
import { calculateBmi } from "./bmiCalculator.ts";
import { calculateExercises } from "./exerciseCalculator.ts";

const app = express();

app.use(express.json());

app.get('/hello', (_req, res) => {
    res.send('Hello Full Stack!');
});

app.get('/bmi', (req, res) => {
    try {
        const height = parseNumber(req.query.height); 
        const weight = parseNumber(req.query.weight);
        if(height <= 0 || weight <= 0){
            throw new Error(`Please enter a valid value for height or weight. You entered: Height: ${height}, Weight: ${weight}`);
        }
        return res.status(200).json({ weight, height, bmi: calculateBmi(height, weight) });

    } catch (error: unknown) {
        let errorMessage = 'Failed in the conversion of your entered data!';
        if (error instanceof Error) {
            errorMessage += ' Error: ' + error.message;
        }
        console.log(errorMessage);
        return res.status(400).json({ error: "malformatted parameters" });
    }
});


app.post('/exercises', (req, res) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    const { daily_exercises, target } = req.body ?? {};

    if (daily_exercises === undefined || target === undefined) {
        return res.status(400).json({ error: "parameters missing" });
    }

    try {
        if (!Array.isArray(daily_exercises)) {
            throw new Error('daily_exercises is not an array');
        }
        const dailyHours = daily_exercises.map(value => parseNumber(value));
        const targetHours = parseNumber(target);

        return res.json(calculateExercises(targetHours, dailyHours));
    } catch (error: unknown) {
        let errorMessage = 'Failed in the conversion of your entered data!';
        if (error instanceof Error) {
            errorMessage += ' Error: ' + error.message;
        }
        console.log(errorMessage);
        return res.status(400).json({ error: "malformatted parameters" });
    }
});


const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});


/*
WebBmi:
Add an endpoint for the BMI calculator that can be used by doing an HTTP GET request to the endpoint bmi and specifying the input with 'query string parameters' i.e, to get the BMI of a person with a height of 180 and weight of 72 the url is;
http://localhost:3003/bmi?height=180&weight=72
We have not used this, I have no idea how to implement that. 
- If the query parameters of the request are of the wrong type or missing, a response with proper status code and an error message is given:
	{
		error: "malformatted parameters"
	}
- Do not copy the calculator code to file index.ts; make it a TypeScript module, which can be imported into index.ts
- Then it says consider adding the condition process.argv[1] === import.meta.filename to the file bmiCalculator.ts ; but no explanation, it says it tests whether the module is main - it is run directly from the command line, or used by other modules that import functions from it; e.g. index.ts, parsing command-line arguments makes sense only if the module is main. Without this condition, you might see argument validation errors when starting the application via npm start or npm run dev.
*/ 