import axios from 'axios';

// db1
//const API_URL = 'https://moveit-fc53.restdb.io/';
//const API_KEY = 'a00e231be8fa19c7ae97b193dc93b5c3c8ef0';

// db2
const API_URL = 'https://moveit2-1053.restdb.io/';
const API_KEY = '4279c96f5f584778156f1429daa54471495c6';


const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'x-apikey': API_KEY,
    'Content-Type': 'application/json',
  },
});

// definir estrutura do objeto exercicio usando uma interface do typescript. impõe estrutura especifica para o objeto
interface Exercise {
  name: string;
  target: string;
  bodyPart: string;
  secondaryMuscles: string;
  equipment: string;
  instructions: string;
  gifUrl: string;
}

// Estrutura dos planos de treino
interface TrainingPlan {
  id: string;
  userId: string;
  name: string;
  exercises: Exercise[];
  createdAt: string; // ISO date
}

export async function addFavorite(exercise: Exercise) {
  try {
    console.log('Adding favorite:', exercise);

    // verificação da estrutura dos dados
    const { name, target, bodyPart, secondaryMuscles, equipment, instructions, gifUrl } = exercise;
    if (!name || !target || !bodyPart || !secondaryMuscles || !equipment || !instructions || !gifUrl) {
      throw new Error('Invalid exercise data');
    }

    // post do favorito para a api 
    const response = await apiClient.post('/rest/favoritos', { name, target, bodyPart, secondaryMuscles, equipment, instructions, gifUrl });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Error adding favorite:', error.response?.data || error.message);
    }
    throw error;
  }
}

export async function getTrainingPlans() {
  try {
    const response = await apiClient.get('/rest/planosdetreino');
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Error fetching training plans:', error.response?.data || error.message);
    }
    throw error;
  }
}

export async function addTrainingPlan(trainingPlan: TrainingPlan) {
  try {
    console.log('Adding training plan:', trainingPlan);

    const { id, userId, name, exercises, createdAt } = trainingPlan;
    if (!id || !userId || !name || !exercises || !createdAt) {
      throw new Error('Invalid training plan data');
    }

    const response = await apiClient.post('/reste/planosdetreino', { id, userId, name, exercises, createdAt });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Error adding training plan:', error.response?.data || error.message);
    }
    throw error;
  }
}

export async function getFavorites() {
  try {
    const response = await apiClient.get('/rest/favoritos');
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Error fetching favorite exercisess:', error.response?.data || error.message);
    }
    throw error;
  }
}
export async function removeFavorite(id: string) {
  try {
    const response = await apiClient.delete(`/rest/favoritos/${id}`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Error removing favorite:', error.response?.data || error.message);
    }
    throw error;
  }
}