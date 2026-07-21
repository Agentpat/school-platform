const Gallery = require("../models/Gallery");



// Create Gallery Item

const createGalleryItem = async(req,res)=>{

    try{

        const galleryItem = await Gallery.create({

            ...req.body,

            school:req.user.school,

            createdBy:req.user._id

        });



        res.status(201).json({

            success:true,

            galleryItem

        });


    }catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};




// Get School Gallery

const getGalleryItems = async(req,res)=>{

    try{

        const gallery = await Gallery.find({

            school:req.user.school

        }).sort({

            createdAt:-1

        });



        res.json({

            success:true,

            gallery

        });


    }catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};




// Delete Gallery Item

const deleteGalleryItem = async(req,res)=>{

    try{

        const item = await Gallery.findOne({

            _id:req.params.id,

            school:req.user.school

        });



        if(!item){

            return res.status(404).json({

                message:"Gallery item not found"

            });

        }



        await item.deleteOne();



        res.json({

            success:true,

            message:"Gallery item deleted"

        });


    }catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};



module.exports = {

    createGalleryItem,

    getGalleryItems,

    deleteGalleryItem

};