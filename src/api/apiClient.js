import axios from "axios";

const BASE_URL = "http://localhost:3001";

// Users
export const getUsers = () => axios.get(`${BASE_URL}/users`);
export const getUserById = (id) => axios.get(`${BASE_URL}/users/${id}`);
export const createUser = (user) => axios.post(`${BASE_URL}/users`, user);
export const updateUser = (id, user) => axios.put(`${BASE_URL}/users/${id}`, user);
export const deleteUser = (id) => axios.delete(`${BASE_URL}/users/${id}`);

// Articles
export const getArticlesByUserId = (userId) =>
    axios.get(`${BASE_URL}/articles`, { params: { user_id: userId } });
export const createArticle = (article) => axios.post(`${BASE_URL}/articles`, article);
export const updateArticle = (id, article) => axios.put(`${BASE_URL}/articles/${id}`, article);
export const deleteArticle = (id) => axios.delete(`${BASE_URL}/articles/${id}`);