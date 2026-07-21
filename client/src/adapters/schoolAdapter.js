const schoolAdapter = (data)=>{

    const school = data.school;



    return {


        name: school.name,



        hero:{

            title: school.name,

            subtitle: school.motto || "",

            description: school.about || "",

            image:
            school.branding?.heroImage || ""

        },



        branding:{

            logo:
            school.branding?.logo || "",

            primaryColor:
            school.primaryColor,

            secondaryColor:
            school.secondaryColor

        },



        stats:[

            {
                label:"Students",
                value:"500+"
            },

            {
                label:"Teachers",
                value:"50+"
            },

            {
                label:"Years Of Excellence",
                value:"10+"
            }

        ],



        about:{

            description:
            school.about || "",

            vision:
            school.vision || "",

            mission:
            school.mission || ""

        },



        programs:

            (school.features || []).map((item)=>({

                id:item._id,

                ageRange:"",

                name:item.title,

                description:item.description

            })),



        gallery:

            (data.gallery || []).map((item)=>({

                id:item._id,

                image:item.image,

                title:item.title

            })),



        testimonials:

            data.testimonials || [],



        news:

            (data.news || []).map((item)=>({

                id:item._id,

                title:item.title,

                description:item.description,

                image:item.image,

                date:item.createdAt

            })),



        admission:

            data.admission || {

                process:[],

                requirements:[]

            },



        principal:

            school.principal || {},



        contact:

            school.contact || {},



        social:

            school.social || {}



    };


};



export default schoolAdapter;