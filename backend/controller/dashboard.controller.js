const User = require("./../models/user.model");

const getProfile = async (req,res) => {

    try{
        const userId = req.user.id;
        const allUser =  await User.find();
        res.status(200).json({message : "all users found" ,allUser});
    }
    catch(err){
        res.status(500).json({message:"unable to load users",error : err.message});
    }
}
module.exports = {getProfile};