import "../../../styles/templates/modern/about-preview.css";


const AboutPreview = ({
    school
}) => {


    const about = school?.about || {

        description: "",
        mission: "",
        vision: ""

    };


    const values = school?.features || [];



    return (

        <section
            id="about"
            className="about-preview"
        >



            <div className="about-preview__content">


                <span className="about-preview__badge">

                    Why Families Choose Us

                </span>



                <h2>

                    More Than Education,
                    We Build Future Leaders

                </h2>



                <p>

                    {
                        about.description ||
                        "Discover a school committed to academic excellence, character development, and preparing students for the future."
                    }

                </p>



            </div>





            <div className="about-preview__cards">



                <div className="about-card">


                    <h3>

                        Mission

                    </h3>



                    <p>

                        {
                            about.mission ||
                            "Our mission is to provide quality education while developing confident and responsible learners."
                        }

                    </p>



                </div>







                <div className="about-card">


                    <h3>

                        Vision

                    </h3>



                    <p>

                        {
                            about.vision ||
                            "Our vision is to create an environment where every learner can achieve excellence."
                        }

                    </p>



                </div>



            </div>







            <div className="about-values">



                {
                    values.map((value, index) => (


                        <span

                            key={index}

                            className="value-pill"

                        >

                            {
                                value.title || value
                            }

                        </span>


                    ))
                }



            </div>





        </section>

    );

};


export default AboutPreview;