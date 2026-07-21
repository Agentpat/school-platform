import "../../../styles/templates/modern/gallery-preview.css";


const GalleryPreview = ({
    school
}) => {


    const gallery = school?.gallery?.length
        ? school.gallery
        : [

            {
                id: 1,
                title: "Students Learning In Classroom",
                image:
                    "https://images.unsplash.com/photo-1509062522246-3755977927d7"
            },


            {
                id: 2,
                title: "School Library Activities",
                image:
                    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
            },


            {
                id: 3,
                title: "Students Working Together",
                image:
                    "https://images.unsplash.com/photo-1523240795612-9a054b0db644"
            },


            {
                id: 4,
                title: "Science Learning",
                image:
                    "https://images.unsplash.com/photo-1532094349884-543bc11b234d"
            },


            {
                id: 5,
                title: "School Campus",
                image:
                    "https://images.unsplash.com/photo-1562774053-701939374585"
            },


            {
                id: 6,
                title: "Student Activities",
                image:
                    "https://images.unsplash.com/photo-1577896851231-70ef18881754"
            }

        ];



    return (

        <section
            id="gallery"
            className="gallery-preview"
        >




            <div className="gallery-preview__header">



                <span>

                    Student Life

                </span>





                <h2>

                    Experience Learning Beyond The Classroom

                </h2>





                <p>

                    Explore moments that showcase our vibrant
                    learning environment and student activities.

                </p>



            </div>








            <div className="gallery-preview__grid">



                {
                    gallery.slice(0, 6).map((item, index) => (



                        <article

                            key={
                                item.id ||
                                item._id ||
                                index
                            }

                            className="gallery-preview__card"

                        >






                            <div className="gallery-preview__image">






                                {
                                    item.image ? (


                                        <img

                                            src={item.image}

                                            alt={
                                                item.title ||
                                                "School activity"
                                            }

                                        />


                                    ) : (



                                        <div className="gallery-preview__placeholder">


                                            {
                                                item.title ||
                                                "School Activity"
                                            }


                                        </div>



                                    )
                                }





                            </div>






                        </article>



                    ))
                }



            </div>





        </section>

    );

};


export default GalleryPreview;