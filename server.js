const http = require('http');
const fs = require('fs');
const path = require('path');

const port = process.env.PORT || 3000;
const root = __dirname;
const mime = {'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp'};

http.createServer((req,res)=>{
  const cleanPath = decodeURIComponent(req.url.split('?')[0]);
  const filePath = path.join(root, cleanPath === '/' ? 'index.html' : cleanPath);
  if (!filePath.startsWith(root)){res.writeHead(403);return res.end('Forbidden');}
  fs.readFile(filePath,(err,data)=>{
    if(err){res.writeHead(404);return res.end('Not found');}
    res.writeHead(200,{'Content-Type':mime[path.extname(filePath)] || 'application/octet-stream'});
    res.end(data);
  });
}).listen(port,'0.0.0.0',()=>console.log(`THREADLINE running on port ${port}`));
