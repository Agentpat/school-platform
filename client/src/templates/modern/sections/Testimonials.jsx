import "../../../styles/templates/modern/testimonials.css";


const Testimonials = ({
    school
}) => {


    const testimonials = school?.testimonials?.length
        ? school.testimonials
        : [

            {
                id: 1,
                message:
                    "Royal Heights Academy has provided my child with an excellent learning environment. The teachers are supportive and dedicated.",
                parentName:
                    "Mrs. Johnson",
                childClass:
                    "Primary 5"
            },


            {
                id: 2,
                message:
                    "We have seen great improvement in our child's confidence, discipline, and academic performance.",
                parentName:
                    "Mr. Adewale",
                childClass:
                    "Secondary 2"
            },


            {
                id: 3,
                message:
                    "A wonderful school community that focuses on both academic excellence and character development.",
                parentName:
                    "Mrs. Williams",
                childClass:
                    "Primary 3"
            }

        ];



    return (

        <section className="testimonials">





            <div className="testimonials-header">



                <span>

                    Parent Experiences

                </span>





                <h2>

                    What Families Say About Us

                </h2>





                <p>

                    Hear from parents whose children learn,
                    grow and thrive in our community.

                </p>



            </div>








            <div className="testimonials-grid">



                {
                    testimonials.slice(0,3).map((testimonial,index)=>(



                        <article

                            key={
                                testimonial.id ||
                                testimonial._id ||
                                index
                            }

                            className="testimonial-card"

                        >






                            <p className="testimonial-message">



                                "
                                {
                                    testimonial.message ||
                                    "This school provides a supportive environment where students can learn and grow."
                                }
                                "



                            </p>









                            <div className="testimonial-author">





                                <h4>



                                    {
                                        testimonial.parentName ||
                                        "Parent"
                                    }



                                </h4>









                                <span>



                                    Parent

                                    {
                                        testimonial.childClass
                                            ? ` • ${testimonial.childClass}`
                                            : ""
                                    }



                                </span>







                            </div>





                        </article>



                    ))
                }



            </div>





        </section>

    );

};


export default Testimonials;