const User = require("./../models/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const SECRET_KEY = process.env.SECRET_KEY;


const registerUser = async(req,res) => {
    try{
      const {username , email ,password} = req.body;

      if(!username || !email || !password ) {return res.status(400).json({message : "invalid Input"})};

      const userExist = await User.findOne({email});
      if(userExist) {return res.json(`user already exist wth ${email}`) }
 
      const usernameExist = await User.findOne({username});
       if(usernameExist) {return res.json(`user already exist wth ${username}`) }

       const hashedPassword = await bcrypt.hash(password, 10);


       const newUser = await User.create({username,email , password : hashedPassword});


       const token = jwt.sign({id:newUser._id , username : newUser.username}, SECRET_KEY);

       res.setHeader("Authorization",`Bearer ${token}`);

       res.cookie("token", token, {
         httpOnly: true,   // Cannot be accessed from JavaScript
         secure: true,     // Cookie only sent over HTTPS (set false for local dev without https)
         sameSite: "strict", // Prevents CSRF
         maxAge: 24 * 60 * 60 * 1000 // 1 day
});
       
       res.status(201).json({message  : "User Created ",newUser})


    }
    catch(err){
        console.log(err);
        res.status(500).json({message  : "User Creation failed",error : err.message})
        
        
    }
} 

const loginUser = async(req,res) => {
    try{
       const {username , password} = req.body;
       if(!username || !password) {return res.json("please provide a valid credentials")};

       const searchUser  = await User.findOne({username});
       if(!searchUser) {return res.json("user not found please register")};

       const isMatch = await bcrypt.compare(password , searchUser.password);
       if(!isMatch) {return res.json("please enter a valid password")};
       
       const token = jwt.sign({id : searchUser._id , username : searchUser.username}, SECRET_KEY);

       res.setHeader("Authorization" , `Bearer ${token}`);

             res.cookie("token", token, {
         httpOnly: true,   // Cannot be accessed from JavaScript
         secure: true,     // Cookie only sent over HTTPS (set false for local dev without https)
         sameSite: "strict", // Prevents CSRF
         maxAge: 24 * 60 * 60 * 1000 // 1 day
       });
       res.status(202).json({message : "User successfully Login", searchUser});
    }
    catch(err){
        console.log(err);
        res.status(500).json({message  : "User Creation failed ",error : err.message})
    }
}
module.exports =  {registerUser , loginUser} 