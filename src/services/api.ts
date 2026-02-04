 import axios from "axios";

 const API_BASE_URL = 'http://localhost:3000/api';

 //Auth APIs
 export const registerUser = (data: {email:string; firstName: string; lastName: string; password: string}) =>
    axios.post(`${API_BASE_URL}/auth/register`,data);

 export const loginUser = (data: {email:string; password: string}) =>
    axios.post(`${API_BASE_URL}/auth/login`,data);

export const activateUser = (token: string) =>
    axios.get(`${API_BASE_URL}/auth/activate/${token}`);

export const forgotPassword = (email:string) =>
    axios.post(`${API_BASE_URL}/auth/forgot-password`,{email});

export const resetPassword = (token: string, password:string) =>
    axios.post(`${API_BASE_URL}/auth/reset-password/${token}`, {password});

//File APIs
export const getFiles = (token: string) =>
    axios.get(`${API_BASE_URL}/files`, {headers:{Authorization: `Bearer ${token}`}});

export const createFolder = (name: string, token: string)=>
    axios.post(`${API_BASE_URL}/files/folder`, {name},{headers:{Authorization: `Bearer ${token}`}});

export const uploadFiles = (FormData: FormData, token: string)=>
    axios.post(`${API_BASE_URL}/files/upload`, FormData,{
        headers:{ Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data'}
});

export const downloadFile = (id:string, token:string)=>
    axios.get(`${API_BASE_URL}/files/download/${id}`, {headers:{Authorization: `Bearer ${token}`}});