const jwt = require("jsonwebtoken");

const verifyJWT = (req,res,next)=>{
    try{
       const authHeader = req.headers["authorization"] || req.headers.Authorization;
       if(!authHeader) {return res.status(401).json({message : "Token missing"})}

       const token = authHeader.split(" ")[1];
       if(!token) {return res.status(401).json({message : "user Unauthorize"})};

       const decode = jwt.verify(token , process.env.SECRET_KEY);
       if(!decode) {return res.status(401).json({message : "user Unauthorize"})};

       req.user = decode;
       console.log(req.user);
       next();
    }
    catch(err){
        res.status(500).json({message : "invalid Token" , error : err.message});
    }
}
module.exports = {verifyJWT};