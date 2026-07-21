import "./Navbar.css";

import {
    useTheme
} from "../../../context/ThemeContext";


const Navbar = ({
    school = {}
}) => {


    const theme = useTheme();



    const logo =
        school?.branding?.logo ||
        theme?.logo;



    return (

        <header className="school-navbar">


            <div className="navbar-container">



                <div className="navbar-brand">



                    {
                        logo ? (


                            <img

                                src={logo}

                                alt={
                                    school.name ||
                                    "School Logo"
                                }

                                className="navbar-logo"

                            />


                        ) : (


                            <div className="navbar-logo-placeholder">


                                {
                                    school.name
                                    ?.charAt(0)
                                    ?.toUpperCase()
                                    ||
                                    "S"
                                }


                            </div>


                        )

                    }






                    <span className="navbar-school-name">


                        {
                            school.name ||
                            "School Name"
                        }


                    </span>





                </div>









                <nav className="navbar-links">



                    <a href="#about">

                        About

                    </a>





                    <a href="#programs">

                        Programs

                    </a>





                    <a href="#gallery">

                        Gallery

                    </a>





                    <a href="#news">

                        News

                    </a>





                    <a href="#admissions">

                        Admissions

                    </a>





                </nav>









                <button

                    className="navbar-btn"

                    onClick={() =>
                        document
                        .getElementById("admissions")
                        ?.scrollIntoView({
                            behavior:"smooth"
                        })
                    }

                    aria-label="Apply for admission"

                >

                    Apply Now


                </button>







            </div>


        </header>

    );

};


export default Navbar;