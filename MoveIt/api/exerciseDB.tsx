import axios from 'axios';

const API_URL = 'https://exercisedb.p.rapidapi.com';
const API_KEY = '5a8a021541msh84eb931f8b20190p16e884jsn1afd6e4ee112';

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'x-rapidapi-key': API_KEY,
    'x-rapidapi-host': 'exercisedb.p.rapidapi.com',
  },
});

export async function checkStatus() {
  try {
    const response = await apiClient.get('/status');
    console.log(response.data);
    return response.data;
  } catch (error) {
    console.error('Error checking status:', error);
    throw error;
  }
}

export async function getExercises(limit: number = 10) {
  try {
    const response = await apiClient.get(`/exercises`);
    return response.data.slice(0, limit);
  } catch (error) {
    console.error('Error fetching exercises:', error);
    throw error;
  }
}