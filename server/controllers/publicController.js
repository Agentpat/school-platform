const School = require("../models/School");
const News = require("../models/News");
const Gallery = require("../models/Gallery");
const Admission = require("../models/Admission");



// PUBLIC SCHOOL WEBSITE DATA

exports.getPublicProfile = async (req,res)=>{

    try {


        const {
            slug
        } = req.params;



        const school = await School.findOne({
            slug
        });



        if(!school){

            return res.status(404).json({

                success:false,

                message:"School not found"

            });

        }



        const news = await News
            .find({
                school:school._id
            })
            .sort({
                createdAt:-1
            });



        const gallery = await Gallery
            .find({
                school:school._id
            })
            .sort({
                createdAt:-1
            });



        const admission = await Admission
            .findOne({
                school:school._id
            });



        res.status(200).json({

            success:true,

            data:{

                school,

                news,

                gallery,

                admission

            }

        });



    }catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};





// PUBLIC NEWS

exports.getPublicNews = async (req,res)=>{

    try {


        const news = await News
            .find()
            .sort({
                createdAt:-1
            });



        res.status(200).json({

            success:true,

            data:news

        });



    }catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};





// PUBLIC GALLERY

exports.getPublicGallery = async(req,res)=>{

    try {


        const gallery = await Gallery
            .find()
            .sort({
                createdAt:-1
            });



        res.status(200).json({

            success:true,

            data:gallery

        });



    }catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};





// PUBLIC ADMISSIONS

exports.getPublicAdmissions = async(req,res)=>{

    try {


        const admission = await Admission
            .findOne();



        res.status(200).json({

            success:true,

            data:admission

        });



    }catch(error){


        res.status(500).json({

            success:false,

            message:error.message

        });


    }

};