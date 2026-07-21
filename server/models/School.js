const mongoose = require("mongoose");


const schoolSchema = new mongoose.Schema(
{

    // Basic Information

    name:{
        type:String,
        required:true,
        trim:true
    },


    slug:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
    },


    motto:{
        type:String,
        default:""
    },



    // Website Branding

    branding:{

        logo:{
            type:String,
            default:""
        },


        favicon:{
            type:String,
            default:""
        },


        heroImage:{
            type:String,
            default:""
        }

    },



    // Theme Customization

    primaryColor:{
        type:String,
        default:"#1e3a8a"
    },


    secondaryColor:{
        type:String,
        default:"#f59e0b"
    },



    // About Section

    about:{
        type:String,
        default:""
    },


    vision:{
        type:String,
        default:""
    },


    mission:{
        type:String,
        default:""
    },



    // Principal Information

    principal:{

        name:{
            type:String,
            default:""
        },


        message:{
            type:String,
            default:""
        },


        image:{
            type:String,
            default:""
        }

    },



    // Contact Information

    contact:{

        phone:{
            type:String
        },


        email:{
            type:String
        },


        address:{
            type:String
        }

    },



    // Social Media

    social:{

        facebook:{
            type:String,
            default:""
        },


        instagram:{
            type:String,
            default:""
        },


        twitter:{
            type:String,
            default:""
        },


        whatsapp:{
            type:String,
            default:""
        }

    },



    // Homepage Features

    features:[

        {

            title:{
                type:String
            },


            description:{
                type:String
            }

        }

    ],



    createdAt:{
        type:Date,
        default:Date.now
    }


},
{
    timestamps:true
}
);



module.exports = mongoose.model(
    "School",
    schoolSchema
);