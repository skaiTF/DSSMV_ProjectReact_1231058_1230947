import { getExercises } from '../api/exerciseDB';

describe('getExercises', () => {
  it('should return an array of exercises', async () => {
    const exercises = await getExercises(5);
    console.log(exercises);
    expect(exercises).toHaveLength(5);
  });
});