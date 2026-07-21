import useSchoolLoader from "../../hooks/useSchoolLoader";

import ModernSchool from "../../templates/modern/ModernSchool";

import schoolAdapter from "../../adapters/schoolAdapter";

import { ThemeProvider } from "../../context/ThemeContext";

const SchoolHome = () => {


    const {
        school,
        loading
    } = useSchoolLoader();



    if (loading) {

        return <p>Loading school...</p>;

    }



    if (!school) {

        return <p>School not found</p>;

    }



    const websiteData =
        schoolAdapter(school);



    console.log(
        "WEBSITE DATA:",
        websiteData
    );



    return (

        <ThemeProvider
            school={websiteData}
        >

            <ModernSchool
                school={websiteData}
            />

        </ThemeProvider>

    );

};


export default SchoolHome;