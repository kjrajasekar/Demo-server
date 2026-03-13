let exp=require('express')
let bd=require('body-parser')
let db=require('./demo.json')

// function valid(req, res, next){
// if(validtoken){
//     next()
// }else{
//     res.send("invalid token")
// }
// }

let app=exp()
app.use(bd.json())
app.use(bd.urlencoded())

app.get("/",(req, res)=>{
    res.send("welcome to express")
})
app.get("/home",(req, res)=>{
    res.send({msg:"welcome to express"})
})
app.get("/product/:id",(req, res)=>{
    let id=req.params.id
    res.send({msg:"welcome to express", _id:id})
})
app.get("/create",(req, res)=>{
    let data=req.query
    res.send({msg:"welcome to express", _data:data})
})
app.post("/main",(req, res)=>{
    let data=req.body
    res.send({msg:"welcome to express", _data:db})
})




app.listen(9000)