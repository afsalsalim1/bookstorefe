import { Axios } from "axios";
import AxiosConfig from "./axiosConfig";
import { BASEURL } from "./baseURL";

const appendTokenWithMult = ()=>{
  let token = localStorage.getItem('token')
  let headers ={
    authorization:`Bearer ${token}`,
    'content-Type':'multipart/form-data'
  }
  return headers
}


const appendToken = ()=>{
  let token = localStorage.getItem('token')
  let headers ={
    authorization:`Bearer ${token}`,
   
  }
  return headers
}

export const registerUser = async(reqBody)=>{
    return await AxiosConfig ('post',`${BASEURL}/register`,reqBody)
}
export const loginUser = async(reqBody)=>{
      return await AxiosConfig ('post',`${BASEURL}/login`,reqBody)
}
export const googleLoginApi = async(reqBody)=>{
    return await AxiosConfig ('post',`${BASEURL}/googleLogin`,reqBody)
}

export const updateProfile = async(reqBody)=>{
  return await AxiosConfig('patch',`${BASEURL}/updateProfile`,reqBody,appendTokenWithMult())
}
export const addBook =async(reqBody)=>{
    return await AxiosConfig('post',`${BASEURL}/addBook`,reqBody,appendTokenWithMult())
}
export const getAllBooks = async()=>{
    return await  AxiosConfig('get',`${BASEURL}/getAllBooks`,"",appendToken())
}
export const getSingleBook = async(id)=>{
    return await AxiosConfig ('get',`${BASEURL}/${id}/getBook`,"",appendToken())
}
export const getLimitedBooks = async()=>{
    return await  AxiosConfig('get',`${BASEURL}/getLimitedBooks`,"")
}

export const buyBook = async(id)=>{
    return await  AxiosConfig('patch',`${BASEURL}/${id}/buyBook`,"",appendToken())
}
export const getUserBroughtBooks = async()=>{
    return await  AxiosConfig('get',`${BASEURL}/getUserBroughtBooks`,"",appendToken())
}
export const getUserSellBooks = async()=>{
    return await  AxiosConfig('get',`${BASEURL}/getUserSellBooks`,"",appendToken())
}
export const DeleteBooks = async(id)=>{
  return await AxiosConfig('delete',`${BASEURL}/${id}/deleteBooks`,{},appendToken())
}
export const getAllUsers = async()=>{
    return await  AxiosConfig('get',`${BASEURL}/getAllUsers`,"",appendToken())
}
export const DeleteUser = async(id)=>{
  return await AxiosConfig('delete',`${BASEURL}/${id}/deleteUser`,{},appendToken())
}