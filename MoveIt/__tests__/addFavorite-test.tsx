import { addFavorite, getFavorite } from "@/api/restDB";

describe('addFavorite', () => {
    it('should add a favorite exercise and retrieve it', async () => {
        const exercise = {
            id: '0000',
            name: 'TestExercise',
            target: 'TestTarget',
            bodyPart: 'TestBodyPart',
            secondaryMuscles: ['TestSecondaryMuscle'],
            equipment: 'TestEquipment',
            instructions: ['TestInstructions'],
            gifUrl: 'TestGifUrl'
        };

        // Add the favorite exercise
        const addResponse = await addFavorite(exercise);
        console.log('Add Response:', addResponse);
        expect(addResponse).toBeDefined();

        // Use the _id from the addResponse to retrieve the favorite exercise
        const retrievedExercise = await getFavorite(addResponse._id);
        console.log('Retrieved Exercise:', retrievedExercise);
        expect(retrievedExercise).toBeDefined();
        expect(retrievedExercise.id).toBe(exercise.id);
        expect(retrievedExercise.name).toBe(exercise.name);
        expect(retrievedExercise.target).toBe(exercise.target);
        expect(retrievedExercise.bodyPart).toBe(exercise.bodyPart);
        expect(retrievedExercise.secondaryMuscles).toEqual(exercise.secondaryMuscles);
        expect(retrievedExercise.equipment).toBe(exercise.equipment);
        expect(retrievedExercise.instructions).toEqual(exercise.instructions);
        expect(retrievedExercise.gifUrl).toBe(exercise.gifUrl);
    });
});