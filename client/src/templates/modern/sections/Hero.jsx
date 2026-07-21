import "../../../styles/templates/modern/hero.css";

import {
    useTheme
} from "../../../context/ThemeContext";


const Hero = ({ school }) => {


    const theme = useTheme();


    const hero = school?.hero || {};



    return (

        <section className="hero">


            <div className="hero-content">


                <span className="hero-badge">

                    Excellence In Education

                </span>




                <h1>

                    {hero.title}

                </h1>




                <h2>

                    {hero.subtitle}

                </h2>




                <p>

                    {hero.description}

                </p>




                <div className="hero-actions">


                    <button
                        className="primary-btn"
                    >

                        {
                            hero.primaryButton ||
                            "Apply Now"
                        }

                    </button>




                    <button
                        className="secondary-btn"
                    >

                        {
                            hero.secondaryButton ||
                            "Schedule A Visit"
                        }

                    </button>



                </div>



            </div>





            <div className="hero-image">


                {
                    hero.image && (

                        <img

                            src={hero.image}

                            alt={
                                hero.title ||
                                school.name
                            }

                        />

                    )
                }



            </div>




        </section>

    );

};



export default Hero;