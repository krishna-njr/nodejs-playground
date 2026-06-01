

const http = require('http'); 
const { json } = require('stream/consumers');


// HTTP Fundamentals	
//  What is HTTP?
// 	Client-server architecture
// 	Request-response lifecycle
// 	Stateless protocol
// 	HTTP versions
// 	HTTP/1.1
// 	HTTP/2
// 	HTTP/3 basics
	
// HTTP Methods	
//  GET
// 	POST
// 	PUT
// 	PATCH
// 	DELETE
// 	OPTIONS
// 	HEAD
	
// Status Codes	
//  1xx
// 	2xx
// 	3xx
// 	4xx
// 	5xx


const server = http.createServer((req, res) => {

    // res.writeHead({'Content-t'})
    // methods : 

    const path = req.url; 
    const method = req.method; 

    console.log(path, method); 

    if(path === '/' && method === 'GET'){
        res.writeHead(200, { 'content-type': 'text/plain'})
        res.end('Home Route'); 
    }
    else if(path === '/user' && method === 'POST'){
        //    console.log("somthing in /user")

        let data = [];  
        req.on('data', (chunk) => {
        console.log(`Data in chunk: `, chunk); 
        data.push(chunk); 
        // console.log(data); 
    }); 

        req.on('end', () => {

            data = Buffer.concat(data).toString(); 
            data = JSON.parse(data); 
            console.log("buffer data :", data)
            // console.log('after ending : ', data)
            res.writeHead(201, {"content-type": 'Application/json'})
            res.end(JSON.stringify({userData: data})); 
        })
        
        
        console.log("processed data : ", data); 

    }

    else {
        
        res.end(JSON.stringify({data: "hello world", ip: req.ip}));  
    }



});

const PORT = process.env.PORT || 3000; 

server.listen(PORT, (req, res) => {
    console.log(`server is up on running on ${PORT}`); 
}); 





