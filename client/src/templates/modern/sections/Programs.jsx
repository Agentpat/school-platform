import "../../../styles/templates/modern/programs.css";


const Programs = ({
    school
}) => {


    const programs = school?.programs?.length
        ? school.programs
        : [

            {
                id: 1,
                name: "Early Years Education",
                ageRange: "Ages 3 - 5",
                description:
                    "Building strong foundations through creativity, exploration, and guided learning."
            },


            {
                id: 2,
                name: "Primary Education",
                ageRange: "Ages 6 - 11",
                description:
                    "Developing academic excellence, confidence, and essential life skills."
            },


            {
                id: 3,
                name: "Secondary Education",
                ageRange: "Ages 12 - 17",
                description:
                    "Preparing students for higher education and future leadership."
            }

        ];



    return (

        <section
            id="programs"
            className="programs"
        >





            <div className="programs-header">



                <span>

                    Academic Pathways

                </span>





                <h2>

                    Programs Designed For Every Stage Of Learning

                </h2>





                <p>

                    From early childhood education to secondary school,
                    we provide a strong foundation for lifelong success.

                </p>



            </div>








            <div className="programs-grid">



                {
                    programs.map((program, index) => (



                        <article

                            key={
                                program.id ||
                                program._id ||
                                index
                            }

                            className="program-card"

                        >






                            <span className="program-age">


                                {
                                    program.ageRange ||
                                    "All Levels"
                                }


                            </span>








                            <h3>


                                {
                                    program.name ||
                                    "Academic Program"
                                }


                            </h3>








                            <p>


                                {
                                    program.description ||
                                    "A structured learning program designed to support student growth and achievement."
                                }


                            </p>





                        </article>



                    ))
                }



            </div>





        </section>

    );

};


export default Programs;