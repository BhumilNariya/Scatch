const express=require("express");
const router=express.Router();
const {registerUser, loginUser,logout }=require("../controller/authController");


router.get("/",(req,res)=>{
    res.send("Hey User it's working");
});
router.post("/register", registerUser );

router.post("/login", loginUser );

router.post("/logout", logout );

module.exports=router;