import axios from 'axios';

// db1
//const API_URL = 'https://moveit-fc53.restdb.io/';
//const API_KEY = 'a00e231be8fa19c7ae97b193dc93b5c3c8ef0';

// db2
//const API_URL = 'https://moveit2-1053.restdb.io/';
//const API_KEY = '4279c96f5f584778156f1429daa54471495c6';

// db3
const API_URL = 'https://moveit3-adca.restdb.io/';
const API_KEY = 'cd9ece0acb148711c656cab753181c34dba1f';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'x-apikey': API_KEY,
    'Content-Type': 'application/json',
  },
});

// definir estrutura do objeto exercicio usando uma interface do typescript. impõe estrutura especifica para o objeto
interface Exercise {
  id: string;
  name: string;
  target: string;
  bodyPart: string;
  secondaryMuscles: string[];
  equipment: string;
  instructions: string[];
  gifUrl: string;
}

// Estrutura dos planos de treino
interface TrainingPlan {
  id: string;
  name: string;
  exercises: Exercise[];
  rest: string;
}

export async function addFavorite(exercise: Exercise) {
  try {
    console.log('Adding favorite:', exercise);

    const { id, name, target, bodyPart, secondaryMuscles, equipment, instructions, gifUrl } = exercise;
    if (!id || !name || !target || !bodyPart || !secondaryMuscles || !equipment || !instructions || !gifUrl) {
      throw new Error('Invalid exercise data');
    }

    const response = await apiClient.post('/rest/favoritos', { id, name, target, bodyPart, secondaryMuscles, equipment, instructions, gifUrl });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Error adding favorite:', error.response?.data || error.message);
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

export async function getFavorite(_id: string) {
  try {
    const response = await apiClient.get(`/rest/favoritos/${_id}`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Error fetching favorite exercise:', error.response?.data || error.message);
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

export async function getTrainingPlan(_id: string) {
  try {
    const response = await apiClient.get(`/rest/planosdetreino/${_id}`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Error fetching training plan:', error.response?.data || error.message);
    }
    throw error;
  }
}

export async function addTrainingPlan(trainingPlan: TrainingPlan) {
  try {
    console.log('Adding training plan:', trainingPlan);

    const { id, name, exercises, rest } = trainingPlan;
    if (!id || !name || !exercises || !rest) {
      throw new Error('Invalid training plan data');
    }

    console.log('Training plan data to be sent:', { id, name, exercises, rest });

    const response = await apiClient.post('/rest/planosdetreino', { id, name, exercises, rest });
    console.log('API response:', response.data);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Error adding training plan:', error.response?.data || error.message);
    }
    throw error;
  }
}

export async function deleteTrainingPlan(id: string) {
  try {
    const response = await apiClient.delete(`/rest/planosdetreino/${id}`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Error deleting training plan:', error.response?.data || error.message);
    }
    throw error;
  }
}

export async function editTrainingPlan(id: string, trainingPlan: TrainingPlan) {
  try {
    console.log('Editing training plan:', trainingPlan);

    const { name, exercises, rest } = trainingPlan;
    if (!name || !exercises || !rest) {
      throw new Error('Invalid training plan data');
    }

    console.log('Training plan data to be sent:', { name, exercises, rest });

    const response = await apiClient.put(`/rest/planosdetreino/${id}`, { name, exercises, rest });
    console.log('API response:', response.data);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error('Error editing training plan:', error.response?.data || error.message);
    }
    throw error;
  }
}