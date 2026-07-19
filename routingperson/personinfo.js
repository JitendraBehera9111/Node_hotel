const express=require("express")
const router=express.Router()
const person=require("./../models/person");

router.post("/",async (req,res)=>{
    try{
     const data=req.body;
     const newperson=new person(data);
    const response=await newperson.save();
    console.log("successfully submitted");
    res.status(200).send(response);
    }
    catch(err)
    {
    console.error(err);
    res.status(500).send(err.message);
    }

})
router.get("/",async(req,res)=>{
    try{
    const data= await person.find();
     res.status(200).send(data);
    }
    catch(err)
    {  console.log(err);
        res.status(500).send(err.message);
    }
})

router.get("/:worker",async(req,res)=>{
    try{
        const worker=req.params.worker;
        if(worker=='chef'||worker=='manager'||worker=='waiter')
        {
            const data= await person.find({work: worker});
            res.status(200).send(data);
            console.log("succeessfully submitted");
        }
        else 
        {
            console.log ("invalid input");
            res.status(404).json({error:" invalid input"});
        }
    }
    catch(err)
    {  console.log(err);
        res.status(500).send(err.message);
    }
})
router.put("/:id",async(req,res)=>{
    try{
const id=req.params.id.trim();
const data=req.body;
const response= await person.findByIdAndUpdate(id,data,{new:true,runvalidator:true});

if(!response){
    return res.status(404).json({error:"person not found"});
}
res.status(200).send(response);
console.log("data updated");

    }
    catch(err)
    {
      console.log(err);
        res.status(500).send(err.message);   
    }
})
module.exports=router;