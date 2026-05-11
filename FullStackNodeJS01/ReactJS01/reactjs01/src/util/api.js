import axios from './axios.customize';

const createUserApi = (name, email, password) => {
    const URL_API = '/v1/api/register';
    return axios.post(URL_API, { name, email, password });
};

const loginApi = (email, password) => {
    const URL_API = '/v1/api/login';
    return axios.post(URL_API, { email, password });
};

const getUserApi = () => {
    const URL_API = '/v1/api/user';
    return axios.get(URL_API);
};

export { createUserApi, loginApi, getUserApi };
