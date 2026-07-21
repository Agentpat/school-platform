import Navbar from "../../components/website/Navbar/Navbar";
import Footer from "../../components/website/Footer/Footer";

import Hero from "./sections/Hero";
import TrustStats from "./sections/TrustStats";
import AboutPreview from "./sections/AboutPreview";
import Programs from "./sections/Programs";
import GalleryPreview from "./sections/GalleryPreview";
import NewsPreview from "./sections/NewsPreview";
import Testimonials from "./sections/Testimonials";
import AdmissionCTA from "./sections/AdmissionCTA";


const ModernSchool = ({
    school
}) => {


    return (

        <>


            <Navbar
                school={school}
            />



            <Hero
                school={school}
            />



            <TrustStats
                school={school}
            />



            <AboutPreview
                school={school}
            />



            <Programs
                school={school}
            />



            <GalleryPreview
                school={school}
            />



            <Testimonials
                school={school}
            />



            <NewsPreview
                school={school}
            />



            <AdmissionCTA
                school={school}
            />



            <Footer
                school={school}
            />


        </>

    );

};


export default ModernSchool;