import "../../../styles/templates/modern/news-preview.css";


const NewsPreview = ({
    school
}) => {


    const news = school?.news?.length
        ? school.news
        : [

            {
                id: 1,
                title:
                    "Royal Heights Academy Welcomes New Students",
                excerpt:
                    "Our school community welcomes new learners and families for another exciting academic session.",
                image:
                    "https://images.unsplash.com/photo-1509062522246-3755977927d7"
            },


            {
                id: 2,
                title:
                    "Students Excel In Academic Competition",
                excerpt:
                    "Our students continue to demonstrate excellence through creativity, teamwork, and dedication.",
                image:
                    "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45"
            },


            {
                id: 3,
                title:
                    "Annual Cultural Day Celebration",
                excerpt:
                    "Students celebrated diversity, creativity, and teamwork during our annual cultural event.",
                image:
                    "https://images.unsplash.com/photo-1523240795612-9a054b0db644"
            }

        ];



    return (

        <section
            id="news"
            className="news-preview"
        >





            <div className="news-preview__header">



                <span>

                    Latest Updates

                </span>





                <h2>

                    News & School Activities

                </h2>





                <p>

                    Stay updated with the latest events,
                    achievements and announcements.

                </p>



            </div>








            <div className="news-preview__grid">



                {
                    news.slice(0, 3).map((item, index) => (



                        <article

                            key={
                                item.id ||
                                item._id ||
                                index
                            }

                            className="news-card"

                        >






                            <div className="news-card__image">






                                {
                                    item.image ? (


                                        <img

                                            src={item.image}

                                            alt={
                                                item.title ||
                                                "School News"
                                            }

                                        />


                                    ) : (



                                        <div>

                                            School News

                                        </div>



                                    )
                                }





                            </div>









                            <div className="news-card__content">





                                <h3>



                                    {
                                        item.title ||
                                        "School Update"
                                    }



                                </h3>









                                <p>



                                    {
                                        item.excerpt ||
                                        item.description ||
                                        "Read the latest updates and activities from our school community."
                                    }



                                </p>









                                <button>



                                    Read More



                                </button>







                            </div>





                        </article>



                    ))
                }



            </div>





        </section>

    );

};


export default NewsPreview;