

const http = require('http'); 


// console.log(http); 

const server = http.createServer((req, res) => {

    // res.writeHead({'Content-t'})

    res.end(JSON.stringify({data: "hello world"})); 

});

const PORT = process.env.PORT || 3000; 

server.listen(PORT, (req, res) => {
    console.log(`server is up on running on ${PORT}`); 
}); 






