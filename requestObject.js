

const { createReadStream } = require('fs');
const http = require('http'); 



const server = http.createServer((req, res) => {

    // res.writeHead({'Content-t'})
    // methods : 

    const path = req.url; 
    const method = req.method; 

    console.log(path, method); 

    if(path === '/stream' && method === 'GET'){
        res.writeHead(200, { 'content-type': 'text/plain'}); 
        // res.writeHead()


        const readableStream = createReadStream(__dirname + '/server.js', 'utf8');

        console.log(readableStream); 

        readableStream.pipe(res); 
        readableStream.on('error', (err) => {
        console.error('File Stream Error:', err);
        res.sendStatus(500);
        
  });
        res.end('Home Route'); 
    }



});

const PORT = process.env.PORT || 3000; 

server.listen(PORT, (req, res) => {
    console.log(`server is up on running on ${PORT}`); 
}); 





