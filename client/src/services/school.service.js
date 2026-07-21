import api from "./api";


const getPublicSchool = async (slug) => {

    const response = await api.get(
        `/public/schools/${slug}`
    );


    return response.data.data;

};



const getSchool = async (slug) => {

    const response = await api.get(
        `/schools/${slug}`
    );


    return response.data;

};



export default {

    getPublicSchool,

    getSchool

};