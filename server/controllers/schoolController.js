const School = require("../models/School");



// Create School (Public/Admin use)
const createSchool = async(req,res)=>{

    try{

        const school = await School.create(req.body);


        res.status(201).json({

            success:true,

            school

        });


    }catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};





// Get All Schools
const getSchools = async(req,res)=>{

    try{

        const schools = await School.find();


        res.json({

            success:true,

            schools

        });


    }catch(error){

        res.status(500).json({

            success:false,

            message:error.message

        });

    }

};







// Get Logged In School Settings

const getMySchool = async(req,res)=>{

    try{


        if(!req.user.school){

            return res.status(404).json({

                message:"No school assigned to this account"

            });

        }



        const school = await School.findById(
            req.user.school
        );



        if(!school){

            return res.status(404).json({

                message:"School not found"

            });

        }



        res.json({

            success:true,

            school

        });



    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }

};








// Update Logged In School Settings

const updateSchool = async(req,res)=>{

    try{


        if(!req.user.school){

            return res.status(404).json({

                message:"No school assigned to this account"

            });

        }




        const school = await School.findByIdAndUpdate(

            req.user.school,

            {

                ...req.body

            },

            {
                new:true,
                runValidators:true
            }

        );




        if(!school){

            return res.status(404).json({

                message:"School not found"

            });

        }




        res.json({

            success:true,

            message:"School settings updated successfully",

            school

        });



    }catch(error){


        res.status(500).json({

            message:error.message

        });


    }

};







module.exports = {

    createSchool,

    getSchools,

    getMySchool,

    updateSchool

};