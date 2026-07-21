import {
    useEffect
} from "react";

import {
    useParams
} from "react-router-dom";

import {
    useSchool
} from "../context/SchoolContext";

import schoolService from "../services/school.service";


const useSchoolLoader = () => {

    const {
        schoolSlug
    } = useParams();


    const {
        school,
        setSchool,
        loading,
        setLoading
    } = useSchool();



    useEffect(() => {


        const loadSchool = async () => {


            if(!schoolSlug) return;



            try {


                setLoading(true);



                const data =
                await schoolService.getPublicSchool(
                    schoolSlug
                );



                setSchool(data);



            } catch(error) {


                console.error(
                    "Failed to load school",
                    error
                );


                setSchool(null);



            } finally {


                setLoading(false);


            }


        };



        loadSchool();



    },[
        schoolSlug,
        setSchool,
        setLoading
    ]);



    return {

        school,

        loading

    };


};


export default useSchoolLoader;