import axios from "axios";

const api = axios.create({
    baseURL:"http://localhost:4000"
});

api.interceptors.request.use(
    (config) => {

        const token = localStorage.getItem("token");

        console.log("TOKEN FROM STORAGE:", token);

        if(token){
            config.headers.Authorization = `Bearer ${token}`;
            console.log("AUTH HEADER:", config.headers.Authorization);
        }

        return config;
    },
    (error)=>{
        return Promise.reject(error);
    }
);

export default api;