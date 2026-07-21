const News = require("../models/News");



// Create News
const createNews = async(req,res)=>{

    try{

        const news = await News.create({

            ...req.body,

            school:req.user.school,

            createdBy:req.user._id

        });


        res.status(201).json({

            success:true,

            news

        });

    }catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};




// Get School News
const getNews = async(req,res)=>{

    try{

        const news = await News.find({

            school:req.user.school

        }).sort({
            createdAt:-1
        });


        res.json({

            success:true,

            news

        });

    }catch(error){

        res.status(500).json({

            message:error.message

        });

    }

};


// Update News
const updateNews = async (req, res) => {
    try {

        const news = await News.findOne({
            _id: req.params.id,
            school: req.user.school
        });

        if (!news) {
            return res.status(404).json({
                message: "News not found"
            });
        }

        const updatedNews = await News.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        res.json({
            success: true,
            news: updatedNews
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};



// Delete News
const deleteNews = async (req, res) => {
    try {

        const news = await News.findOne({
            _id: req.params.id,
            school: req.user.school
        });

        if (!news) {
            return res.status(404).json({
                message: "News not found"
            });
        }

        await news.deleteOne();

        res.json({
            success: true,
            message: "News deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};



module.exports = {

    createNews,
    getNews,
    updateNews,
    deleteNews

};