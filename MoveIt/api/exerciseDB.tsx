import axios from 'axios';

//API1
//const API_URL = 'https://exercisedb.p.rapidapi.com';
//const API_KEY = '5a8a021541msh84eb931f8b20190p16e884jsn1afd6e4ee112';

//API2
//const API_URL = 'https://exercisedb.p.rapidapi.com';
//const API_KEY = '376e0c1611msh43014011748e76dp10e998jsn126d2f2753a1';

//API3
const API_URL = 'https://exercisedb.p.rapidapi.com';
const API_KEY = 'd9b005eb36msh23e51dcf7b15d7ap1b51bfjsndfcefc662e29'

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