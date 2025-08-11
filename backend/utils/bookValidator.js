const z = require("zod");

const createBookSchema = z.object({
    title  : z.string().min(1 ,"title is required "),
    author : z.string().min(1,"author is requried"),
    price : z.number().positive()
}) 
module.exports = createBookSchema ;