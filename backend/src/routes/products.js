const router = require("express").Router();
const supabase = require("../supabase");
router.get("/", async (req,res)=>{
  let query=supabase.from("products").select("id,name,description,category,price,unit,emoji,stock,created_at").eq("is_active",true).order("name");
  if(req.query.category && req.query.category!=="All") query=query.eq("category",req.query.category);
  if(req.query.search) query=query.ilike("name",`%${req.query.search}%`);
  const {data,error}=await query;
  if(error)return res.status(500).json({error:error.message});
  res.json({products:data});
});
router.get("/:id",async(req,res)=>{
  const {data,error}=await supabase.from("products").select("*").eq("id",req.params.id).single();
  if(error)return res.status(404).json({error:"Product not found"});
  res.json({product:data});
});
module.exports=router;