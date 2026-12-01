const http = require('http');
const fs = require("node:fs");

const server = http.createServer(function (req, res) {
    const method = req.method;
    const path = req.url;
    const log = `\n[${Date.now()} : ${method} ${path}]`
    try {
  fs.appendFileSync('log.txt',log , 'utf-8');
  console.log('The "data to append" was appended to file!');
} catch (err) {
  console.log(err)
}
    
    switch (method) {
        case "GET": {
            switch (path) {
                case '/':
                   return res.writeHead(200).end("Hello From the Server!!!")
                case '/contact-us':
                    return res.writeHead(200).end("Email : shahrudra1404@gmail.com , Contact-Number : 7016382733")
                case '/tweet':
                    return res.writeHead(200).end("Tweet1\nTweet2\n")
            }
        }
        case "POST":{
            switch (path) {
                case '/tweet':
                    return res.writeHead(201).end("Your Tweet Was Created!!!")

            }
        }
    }
    return res.writeHead(404).end("You are Lost My Man!!!");
});

server.listen(8000, () => {
    console.log("HTTP server is running on Port 8000")
})