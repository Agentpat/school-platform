const School = require("../models/School");
const User = require("../models/User");
const bcrypt = require("bcryptjs");


// Create School + Admin Account

const createSchoolWithAdmin = async(req,res)=>{

try{


const {

schoolName,

slug,

motto,

email,

password

}=req.body;



// Check existing admin

const existingUser = await User.findOne({
email
});


if(existingUser){

return res.status(400).json({

message:"Admin email already exists"

});

}




// Create School

const school = await School.create({

name:schoolName,

slug,

motto

});





// Hash Password

const hashedPassword = await bcrypt.hash(
password,
10
);





// Create Admin User

const admin = await User.create({

name:`${schoolName} Admin`,

email,

password:hashedPassword,

role:"SCHOOL_ADMIN",

school:school._id

});





res.status(201).json({

success:true,

message:"School created successfully",

school,

admin:{
name:admin.name,
email:admin.email
}

});



}catch(error){


res.status(500).json({

message:error.message

});


}

};



module.exports={
createSchoolWithAdmin
};