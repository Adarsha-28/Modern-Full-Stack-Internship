const User = require("../Models/UserModel");

const signupUser = async(req,res)=>{ //Will get all req
    try{
        const{firstname,lastname,email,phone,password}=req.body;
        const NewUser = new User({
            firstname,
            lastname,
            email,
            phone,
            password
        });
        const SavedUser = await NewUser.save();//wait for each req to save one by one
        res.status(200).json({ //this is try -> if correct this response is sent
            message:"User Registered Succesfully",
            data:SavedUser,
        }); //sending response, if no .json -> it will be as object
    }
    catch(error){
        res.status(404).json({
            message:"User Not Registered, Check again",
            error:error.message,
        });
    }
};

module.exports = {
    signupUser
}