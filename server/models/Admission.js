const mongoose = require("mongoose");

const admissionSchema = new mongoose.Schema(
{
    parentName:{
        type:String,
        required:true
    },

    phone:{
        type:String,
        required:true
    },

    email:{
        type:String,
        default:""
    },

    studentName:{
        type:String,
        required:true
    },

    classApplyingFor:{
        type:String,
        required:true
    },

    message:{
        type:String,
        default:""
    },

    status:{
        type:String,
        enum:[
            "NEW",
            "CONTACTED",
            "ADMITTED",
            "REJECTED"
        ],
        default:"NEW"
    },

    school:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"School",
        required:true
    }

},
{
    timestamps:true
}
);

module.exports = mongoose.model(
    "Admission",
    admissionSchema
);