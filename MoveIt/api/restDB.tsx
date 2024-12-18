import axios from 'axios';

const API_URL = 'https://moveit-fc53.restdb.io/';
const API_KEY = 'a00e231be8fa19c7ae97b193dc93b5c3c8ef0';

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