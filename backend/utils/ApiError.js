class ApiError extends Error {
   constructor(statusCode, message = "default message : something went wrong" , errors =[])
   {  // value passed here will ve chanegt o this.classObj
    //to override
    super(message) 
    this.statusCode = statusCode;
    this.message = message;
    this.success = false;
    this.errors = errors
   }

}
module.exports = ApiError;