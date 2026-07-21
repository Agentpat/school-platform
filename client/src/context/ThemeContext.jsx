import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";


const ThemeContext = createContext();



export const ThemeProvider = ({
    children,
    school
}) => {


    const [theme,setTheme] = useState(null);



    useEffect(()=>{


        if(!school) return;



        const newTheme = {

            primary:
            school.branding?.primaryColor ||
            school.primaryColor ||
            "#1e3a8a",


            secondary:
            school.branding?.secondaryColor ||
            school.secondaryColor ||
            "#f59e0b",


            logo:
            school.branding?.logo || ""

        };



        setTheme(newTheme);



        document.documentElement.style
        .setProperty(
            "--primary-color",
            newTheme.primary
        );


        document.documentElement.style
        .setProperty(
            "--secondary-color",
            newTheme.secondary
        );



    },[school]);



    return (

        <ThemeContext.Provider
            value={theme}
        >

            {children}

        </ThemeContext.Provider>

    );

};



export const useTheme = ()=>{

    return useContext(ThemeContext);

};