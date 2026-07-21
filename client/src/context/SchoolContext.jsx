import {
    createContext,
    useContext,
    useState
} from "react";


const SchoolContext = createContext();



export const SchoolProvider = ({
    children
}) => {


    const [school, setSchool] = useState(null);

    const [loading, setLoading] = useState(true);



    return (

        <SchoolContext.Provider

            value={{
                school,
                setSchool,
                loading,
                setLoading
            }}

        >

            {children}

        </SchoolContext.Provider>

    );

};




export const useSchool = () => {


    const context = useContext(
        SchoolContext
    );


    if(!context){

        throw new Error(
            "useSchool must be used inside SchoolProvider"
        );

    }


    return context;


};