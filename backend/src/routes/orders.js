const router = require("express").Router();
const supabase = require("../supabase");
router.post("/",async(req,res)=>{
  const {customer_name,delivery_address,items}=req.body;
  if(!customer_name||!delivery_address||!Array.isArray(items)||items.length===0)
    return res.status(400).json({error:"customer_name, delivery_address and at least one item are required"});
  const ids=[...new Set(items.map(i=>i.product_id))];
  const {data:products,error:pErr}=await supabase.from("products").select("id,name,price,stock,is_active").in("id",ids);
  if(pErr)return res.status(500).json({error:pErr.message});
  const byId=new Map(products.map(p=>[String(p.id),p]));
  let total=0;
  const orderItems=[];
  for(const item of items){
    const p=byId.get(String(item.product_id)), qty=Number(item.quantity);
    if(!p||!p.is_active)return res.status(400).json({error:"One of the selected products is unavailable"});
    if(!Number.isInteger(qty)||qty<1||qty>99)return res.status(400).json({error:"Invalid item quantity"});
    if(p.stock<qty)return res.status(400).json({error:`Insufficient stock for ${p.name}`});
    total+=Number(p.price)*qty;
    orderItems.push({product_id:p.id,product_name:p.name,quantity:qty,unit_price:p.price,line_total:Number(p.price)*qty});
  }
  const {data:order,error:oErr}=await supabase.from("orders").insert({customer_name,delivery_address,total_amount:Number(total.toFixed(2)),status:"placed"}).select().single();
  if(oErr)return res.status(500).json({error:oErr.message});
  const rows=orderItems.map(i=>({...i,order_id:order.id}));
  const {error:iErr}=await supabase.from("order_items").insert(rows);
  if(iErr){await supabase.from("orders").delete().eq("id",order.id);return res.status(500).json({error:iErr.message});}
  res.status(201).json({order,items:rows});
});
router.get("/:id",async(req,res)=>{
  const {data,error}=await supabase.from("orders").select("*,order_items(*)").eq("id",req.params.id).single();
  if(error)return res.status(404).json({error:"Order not found"});
  res.json({order:data});
});
module.exports=router;