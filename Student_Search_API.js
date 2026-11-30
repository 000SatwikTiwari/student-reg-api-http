
const http = require("http");

let student = {};

const server = http.createServer((req, res) => {

     // CORS headers
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");

    // Handle preflight request
    if (req.method === "OPTIONS") {
        res.writeHead(204);
        return res.end();
    }

    if (req.url === '/reg' && req.method === 'POST') {

        let body = '';

        req.on('data', (chunk) => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                const data = JSON.parse(body);

                for (let x of data) {
                    student[x.name] = x;
                }

                // Registered students response
                res.writeHead(200, {
                    'Content-Type': 'application/json'
                });

                res.end(JSON.stringify({
                    message: "Students registered successfully",
                    registeredNames: Object.keys(student)
                }));

            }
            catch (error) {
                res.writeHead(400, {
                    'Content-Type': 'application/json'
                });

                res.end(JSON.stringify({
                    message: "Invalid JSON data"
                }));
            }
        });
    }

    else if (req.url === '/data' && req.method === 'GET') {

        let body = '';

        req.on('data', (chunk) => {
            body += chunk;
        });

        // FIX: JSON.parse ko end event ke andar rakha
        req.on('end', () => {
            try {
                const data = JSON.parse(body);
                let name = data.name;

                const result = student[name];

                if (!result) {
                    res.writeHead(404, {
                        'Content-Type': 'application/json'
                    });

                    return res.end(JSON.stringify({
                        message: "Student not found"
                    }));
                }

                res.writeHead(200, {
                    'Content-Type': 'application/json'
                });

                res.end(JSON.stringify(result));

            }
            catch (err) {
                res.writeHead(400, {
                    'Content-Type': 'application/json'
                });

                res.end(JSON.stringify({
                    message: "Invalid JSON data"
                }));
            }
        });
    }

    // FIX: Unknown routes handle kiye
    else {
        res.writeHead(404, {
            'Content-Type': 'application/json'
        });

        res.end(JSON.stringify({
            message: "Route not found"
        }));
    }
});

// FIX: Server start kiya
server.listen(3000, () => {
    console.log("Server running on port 3000");
});
