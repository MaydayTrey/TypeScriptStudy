export const parseNumber = (value: unknown): number => {
  const parsed = Number(value);

  if (isNaN(parsed)) {
    throw new Error(`Provided value '${value}' is not a number!`);
  }

  return parsed;
};

export default parseNumber;