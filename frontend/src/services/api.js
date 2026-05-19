// src/services/api.js
import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost/foodrush/backend/api';

const api = axios.create({ baseURL: BASE_URL });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('foodrush_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const loginAPI = (email, password) =>
  api.post('/auth.php?action=login', { email, password });

export const registerAPI = (name, email, password) =>
  api.post('/auth.php?action=register', { name, email, password });

export const getMeAPI = () => api.get('/auth.php?action=me');

// Foods
export const getFoodsAPI = (category = '', search = '') =>
  api.get(`/foods.php?action=list&category=${category}&search=${search}`);

export const getFoodDetailAPI = (id) =>
  api.get(`/foods.php?action=detail&id=${id}`);

export const getCategoriesAPI = () =>
  api.get('/foods.php?action=categories');

// Wishlist
export const getWishlistAPI = () => api.get('/wishlist.php');

export const toggleWishlistAPI = (food_id) =>
  api.post('/wishlist.php', { food_id });

// Orders
export const placeOrderAPI = (items, delivery_address = '') =>
  api.post('/orders.php', { items, delivery_address });

export const getOrdersAPI = () => api.get('/orders.php');

export default api;
