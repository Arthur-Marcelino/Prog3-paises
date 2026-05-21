import axios from 'axios';

const api = axios.create({
  baseURL: 'https://restcountries.com/v3.1',
  timeout: 10000,
});

export async function getAllCountries() {
  const response = await api.get('/all', {
    params: {
      fields: 'name,capital,currencies,flags,region,subregion,population,continents,cca2,cca3'
    }
  });
  return response.data;
}

export async function getCountryByName(name) {
  const response = await api.get(`/name/${encodeURIComponent(name)}`, {
    params: {
      fullText: true,
      fields: 'name,capital,currencies,flags,region,subregion,population,continents,cca2,cca3'
    }
  });
  return response.data[0];
}
