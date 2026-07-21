import "../../../styles/templates/modern/admission-cta.css";


const AdmissionCTA = ({
    school
}) => {


    const admission = school?.admission || {};

    const process = admission.process || [];



    return (

        <section
            id="admissions"
            className="admission-cta"
        >





            <div className="admission-content">





                <span>

                    Admissions Open

                </span>







                <h2>

                    Start Your Child's Journey With Us

                </h2>







                <p>

                    {
                        admission.description ||
                        "Apply today and give your child access to quality education and a supportive learning environment."
                    }

                </p>







                <button>

                    Apply Now

                </button>







            </div>









            {
                process.length > 0 && (



                    <div className="admission-process">





                        {
                            process.map((item, index) => (



                                <div

                                    key={
                                        item.id ||
                                        item._id ||
                                        index
                                    }

                                    className="process-item"

                                >




                                    {
                                        item.title ||
                                        item.name ||
                                        item
                                    }





                                </div>



                            ))
                        }






                    </div>



                )
            }






        </section>

    );

};


export default AdmissionCTA;