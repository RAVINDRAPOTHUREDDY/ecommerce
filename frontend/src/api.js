import axios from 'axios';


const API = axios.create({ baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api/' });


export const fetchProducts = () => API.get('products/').then(r => r.data);
export const fetchProduct = (id) => API.get(`products/${id}/`).then(r => r.data);
export const createOrder = (payload) => API.post('orders/', payload).then(r => r.data);


export default API;