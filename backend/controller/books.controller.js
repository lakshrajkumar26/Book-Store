// const express = require("express");

const Book  = require("../models/books.model");
const ApiError = require("../utils/ApiError");

const createBook = async (req,res,next) => {
    try{
    const {title , author ,  price } = req.body;
    const {id} = req.user; // ensure auth middleware sets req.user.userId 

     if(!title || !author || !price) {throw new ApiError(500 , "Please Enter a valid Input")}

     const existingBook = await Book.findOne({title});
    if(existingBook) {throw new ApiError(500,"Book with same Title Already exists")}
 
    const newBook = await Book.create({title, author,price, createdBy:id});

    res.status(201).json({message : "Book created Sucessfully",book : newBook});
    }
    catch(err){
    //   next(new ApiError(500,"Error creating book",[err])) 
    res.status(500).json({ message: "Error creating book", error: err.message });
    }
}

// This controller supports:
//  Creating books
//  Searching by title/author
//  Filtering by price range
//  Pagination
//  Updating and deleting books

//wait for last 
const getBooks  = async(req,res) => {
    
    try{
        
    //assuming the search will come using req.query 
    // GET /books?page=2&limit=5&search=Harry&minPrice=100&maxPrice=300

    const { minPrice , maxPrice , title , author , price}  = req.query;   
    // Build the query object
    const queryObject = {};


     
    // if(title || author || price){  //can be undefiended if author not pass this 
    //   queryObject.title = title,
    //   queryObject.author = author,
    //   queryObject.price = price
    // }

    if(title){
         queryObject.title =  {$regex :title ,$options: "i"  }; //means if have harr then also return 
    }
    if(author){
         queryObject.author = author;
    }
    if(price){
         queryObject.price = price;
    }
 
    //pagination  {page ,limit , skip} needed so   default page =1; limit =10 
    const limit = Number(req.query.limit) || 3 ; // in query it comes as page = "3"
    const page  = Number(req.query.page) || 1;   //in string comes as page="1"

     const skip = (page-1) * limit //fomula  
    //  const pagination = await Book.skip(skip).page(page).limit(limit);

    console.log("req.params",req.params)
    console.log("queryObject",queryObject)

// const searchedBook = await Book.find(queryObject).sort("-title") for  desending title 
    //?book=harrypother
    //  const searchedBook = await Book.find(req.query)

    const searchedBook = await Book.find(queryObject).sort("price").skip(skip).limit(limit);  //pagination worked 

     res.status(200).json({message:"Books fetched secuessfully", book:searchedBook})

    }
    catch(err){
        res.status(500).json({message:"Error fetching book",error :err.message})
    }
}


const getBooksById  = async(req,res) => {
    try{
        const {id} = req.params;   //set id 

        const books = await Book.findById(id);
        if(!books) { throw new ApiError(404,"Book not Found")};
        res.status(200).json(books);
    }
    catch(err){
        res.status(500).json({message:"Error fetching book",error :err.message})
    }
}


const updateBooks  = async(req,res) => {
     req.params.id   //remember to put /:id on this route with put/patch     
    try{ 
        const {author,title,price} = req.body;
        const {id} = req.params;   //set id           
        const updatedBooks = await Book.findByIdAndUpdate(req.params.id , {title,author,price} , {new:true}); //With { new: true } Now Mongoose returns the document after the update:
        
        if(!updatedBooks) {throw new ApiError(404,"Books not found",[err])};

        res.status(200).json({message:"Book udpated succesfully",updatedBooks});
    }
    catch(err){
        res.status(500).json({message:"Error updating book",error :err.message})
    }
}



const deleteBook = async(req,res) => {
    try{
      const deletedBook = await Book.findByIdAndDelete(req.params.id);
      
      if(!deletedBook) {throw new ApiError(404,"Book not found")};
      
      res.status(200).json({message : "Book deleted successfully"});

    }
    catch(err){
       res.status(500).json({message:"Error deleted book",error :err.message})
    }
}







module.exports = {createBook, getBooks , getBooksById , deleteBook, updateBooks};