
const http = require('http'); 
const repository = require('./repository/studentsRepository'); 


const hostname = '127.0.0.1';
const port = 4000;


function parseRequestBody(req, callback) {
    let body = '';
    req.on('data', chunk => {
        body += chunk.toString();
    });
    req.on('end', () => {
        try {
           
            const parsedBody = JSON.parse(body);
            callback(null, parsedBody);
        } catch (e) {
           
            callback(e, null);
        }
    });
    req.on('error', (err) => {
        callback(err, null);
    });
}


const server = http.createServer((req, res) => {
   
    res.setHeader('Content-Type', 'application/json');

    const urlParts = req.url.split('/');
    const id = parseInt(urlParts[2]);


    // RUTA: GET /students -> Listar todos los estudiantes
    if (req.method === 'GET' && req.url === '/students') {
        res.writeHead(200); // 200 OK
        res.end(JSON.stringify(repository.getAll()));
    }
    // RUTA: GET /students/:id -> Obtener un estudiante por ID
    else if (req.method === 'GET' && urlParts[1] === 'students' && id) {
        const student = repository.getById(id);
        if (student) {
            res.writeHead(200); // 200 OK
            res.end(JSON.stringify(student));
        } else {
            res.writeHead(404); // 404 Not Found
            res.end(JSON.stringify({ message: 'Estudiante no encontrado' }));
        }
    }
    // RUTA: POST /students -> Crear un nuevo estudiante
    else if (req.method === 'POST' && req.url === '/students') {
        parseRequestBody(req, (err, studentData) => {
            if (err) {
                res.writeHead(400); // 400 Bad Request
                res.end(JSON.stringify({ message: 'Cuerpo de la petición inválido o mal formado' }));
                return;
            }

            
            if (!studentData.name || !studentData.email || !studentData.course || !studentData.phone) {
                res.writeHead(400); // 400 Bad Request
                res.end(JSON.stringify({ message: 'Faltan campos obligatorios: name, email, course, phone' }));
                return;
            }

            const newStudent = repository.create(studentData);
            res.writeHead(201); // 201 Created
            res.end(JSON.stringify(newStudent));
        });
    }
    // RUTA: PUT /students/:id -> Actualizar un estudiante
    else if (req.method === 'PUT' && urlParts[1] === 'students' && id) {
        parseRequestBody(req, (err, studentData) => {
            if (err) {
                res.writeHead(400);
                res.end(JSON.stringify({ message: 'Cuerpo de la petición inválido' }));
                return;
            }
            const updatedStudent = repository.update(id, studentData);
            if (updatedStudent) {
                res.writeHead(200); // 200 OK
                res.end(JSON.stringify(updatedStudent));
            } else {
                res.writeHead(404); // 404 Not Found
                res.end(JSON.stringify({ message: 'Estudiante no encontrado para actualizar' }));
            }
        });
    }
    // RUTA: DELETE /students/:id -> Eliminar un estudiante
    else if (req.method === 'DELETE' && urlParts[1] === 'students' && id) {
        const success = repository.remove(id);
        if (success) {
            res.writeHead(200); // 200 OK
            res.end(JSON.stringify({ message: `Estudiante con ID ${id} eliminado correctamente` }));
        } else {
            res.writeHead(404); // 404 Not Found
            res.end(JSON.stringify({ message: 'Estudiante no encontrado para eliminar' }));
        }
    }
    // RUTA: POST /ListByStatus -> Listar estudiantes por estado
    else if (req.method === 'POST' && req.url === '/ListByStatus') {
        parseRequestBody(req, (err, body) => {
            if (err || !body.status) {
                res.writeHead(400);
                res.end(JSON.stringify({ message: 'Se requiere el campo "status" en el cuerpo de la petición' }));
                return;
            }
            const students = repository.listByStatus(body.status);
            res.writeHead(200);
            res.end(JSON.stringify(students));
        });
    }
    // RUTA: POST /ListByGrade -> Listar estudiantes por promedio 
    else if (req.method === 'POST' && req.url === '/ListByGrade') {
        parseRequestBody(req, (err, body) => {
            if (err || typeof body.gpa === 'undefined') {
                res.writeHead(400);
                res.end(JSON.stringify({ message: 'Se requiere el campo "gpa" (numérico) en el cuerpo de la petición' }));
                return;
            }
            const students = repository.listByGrade(body.gpa);
            res.writeHead(200);
            res.end(JSON.stringify(students));
        });
    }
    // RUTA NO ENCONTRADA
    else {
        res.writeHead(404);
        res.end(JSON.stringify({ message: 'Ruta no encontrada' }));
    }
});

// 5. Iniciar el servidor
server.listen(port, hostname, () => {
    console.log(`API REST corriendo en http://${hostname}:${port}/`);
    console.log('Puedes probar los endpoints con Postman.');
});