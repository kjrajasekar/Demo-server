let myserver=require('http')
let url=require('url')
var fs = require('fs');

let app=myserver.createServer((req,res)=>{
  let path=url.parse(req.url,true)
  console.log(path)
   if(path.pathname=="/"){
     res.write("welcome to server")
    res.end()
   }else if(req.url=="/home"){


      fs.readFile('demo.txt', function (err, data) {
    if (err) 
        {
          res.writeHead(200, { 'Content-Type': 'text/html' }); 
        
        // set response content    
        res.write('invalid file format');
        res.end();
        }else{
          res.writeHead(200, { 'Content-Type': 'text/html' }); 
        
        // set response content    
        res.write(data);
        res.end();
        }

    
});

      // set response header
       
   }
   else if(path.pathname=="/product"){
     res.write(JSON.stringify(path.query))
    res.end()
   }else{
res.write("invalid request")
    res.end()
   }
})

app.listen(4545,()=>{console.log("server running")})

console.log("hi")