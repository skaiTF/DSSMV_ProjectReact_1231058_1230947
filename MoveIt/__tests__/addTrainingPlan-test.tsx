import { addTrainingPlan, getTrainingPlan } from "@/api/restDB";

describe('addTrainingPlan', () => {
    it('should add a training plan and retrieve it', async () => {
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

        const trainingPlan = {
            id: '9999',
            name: 'TestTrainingPlan',
            exercises: [exercise],
            rest: '1:00'
        };

        // Add the training plan
        const addResponse = await addTrainingPlan(trainingPlan);
        console.log('Add Response:', addResponse);
        expect(addResponse).toBeDefined();

        // Retrieve the training plan using the _id from the addResponse
        const retrievedPlan = await getTrainingPlan(addResponse._id);
        console.log('Retrieved Training Plan:', retrievedPlan);
        expect(retrievedPlan).toBeDefined();
        expect(retrievedPlan.name).toBe(trainingPlan.name);
        expect(retrievedPlan.exercises).toEqual(trainingPlan.exercises);
        expect(retrievedPlan.rest).toBe(trainingPlan.rest);
    });
});