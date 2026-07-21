const Admission = require("../models/Admission");



// School Admin View Admissions

const getAdmissions = async(req,res)=>{

    try{

        const admissions = await Admission.find({

            school:req.user.school

        }).sort({

            createdAt:-1

        });


        res.json({

            success:true,

            admissions

        });

    }catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};




// Update Admission Status

const updateAdmissionStatus = async(req,res)=>{

    try{

        const admission = await Admission.findOne({

            _id:req.params.id,

            school:req.user.school

        });




        if(!admission){

            return res.status(404).json({

                message:"Admission not found"

            });

        }




        admission.status = req.body.status;

        await admission.save();




        res.json({

            success:true,

            admission

        });

    }catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};



module.exports = {

    getAdmissions,

    updateAdmissionStatus

};