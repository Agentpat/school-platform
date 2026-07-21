const mongoose = require("mongoose");

const gallerySchema = new mongoose.Schema(
{
    title:{
        type:String,
        required:true,
        trim:true
    },

    image:{
        type:String,
        required:true
    },

    category:{
        type:String,
        default:"General"
    },

    school:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"School",
        required:true
    },

    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    }

},
{
    timestamps:true
}
);

module.exports = mongoose.model(
    "Gallery",
    gallerySchema
);