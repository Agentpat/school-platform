import "./Footer.css";


const Footer = ({
    school
}) => {


    const logo =
        school?.branding?.logo || "";



    return (

        <footer className="school-footer">


            <div className="footer-container">


                <div className="footer-brand">


                    {
                        logo ? (

                            <img

                                src={logo}

                                alt={school.name}

                                className="footer-logo"

                            />

                        ) : (


                            <div className="footer-logo-placeholder">

                                {
                                    school?.name
                                        ?.charAt(0)
                                    ||
                                    "S"
                                }

                            </div>

                        )

                    }



                    <h3>

                        {
                            school?.name ||
                            "School Name"
                        }

                    </h3>




                    <p>

                        {
                            school?.about?.description
                            ||
                            "Providing quality education and building future leaders."
                        }

                    </p>


                </div>





                <div className="footer-links">


                    <h4>
                        Quick Links
                    </h4>


                    <a href="#about">
                        About
                    </a>


                    <a href="#programs">
                        Programs
                    </a>


                    <a href="#gallery">
                        Gallery
                    </a>


                    <a href="#admissions">
                        Admissions
                    </a>


                </div>





                <div className="footer-contact">


                    <h4>
                        Contact
                    </h4>



                    <p>

                        {
                            school?.contact?.phone
                            ||
                            "Phone not available"
                        }

                    </p>



                    <p>

                        {
                            school?.contact?.email
                            ||
                            "Email not available"
                        }

                    </p>



                    <p>

                        {
                            school?.contact?.address
                            ||
                            "Address not available"
                        }

                    </p>


                </div>





                <div className="footer-social">


                    <h4>
                        Follow Us
                    </h4>



                    {
                        school?.social?.facebook && (

                            <a
                                href={school.social.facebook}
                                target="_blank"
                            >

                                Facebook

                            </a>

                        )
                    }




                    {
                        school?.social?.instagram && (

                            <a
                                href={school.social.instagram}
                                target="_blank"
                            >

                                Instagram

                            </a>

                        )
                    }




                    {
                        school?.social?.twitter && (

                            <a
                                href={school.social.twitter}
                                target="_blank"
                            >

                                Twitter

                            </a>

                        )
                    }


                </div>


            </div>





            <div className="footer-bottom">


                © {new Date().getFullYear()}{" "}

                {
                    school?.name ||
                    "School"
                }

                . All Rights Reserved.


            </div>



        </footer>

    );

};


export default Footer;