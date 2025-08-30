const http = require("http");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");

const PORT = 3000;

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    // Ruta del archivo HBS
    const filePath = path.join(__dirname, "views", "home.hbs");

    // Leer el archivo de plantilla
    fs.readFile(filePath, "utf8", (err, templateData) => {
      if (err) {
        res.statusCode = 500;
        res.end("Error interno del servidor");
        return;
      }

      // Compilar la plantilla con Handlebars
      const template = handlebars.compile(templateData);

      // Datos dinámicos a enviar
      const data = {
        title: "Servidor con Handlebars 🚀",
        welcomeMessage: "Bienvenido al laboratorio de Node.js",
        day: new Date().toLocaleDateString("es-PE"),
        students: ["Ana", "Luis", "Pedro", "María"],
      };

      // Renderizar la vista con los datos
      const html = template(data);

      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.end(html);
    });
  }    else if (req.url === '/about') {
        fs.readFile(path.join(__dirname, 'views', 'about.hbs'), 'utf8', (err, source) => {
            if (err) {
                res.writeHead(500);
                res.end('Error interno del servidor');
                return;
            }
            const template = handlebars.compile(source);
            const context = {
                course: {
                    name: 'Desarrollo de Aplicaciones Web Avanzado',
                    teacher: 'Edwin William Arévalo Sermeño',
                    date: new Date().toLocaleDateString()
                }
            };
            const html = template(context);
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(html);
        });
    } else if (req.url === '/students') {
        fs.readFile(path.join(__dirname, 'views', 'students.hbs'), 'utf8', (err, source) => {
            if (err) {
                res.writeHead(500);
                res.end('Error interno del servidor');
                return;
            }
            const template = handlebars.compile(source);
            
            let studentsData = [
                { name: 'Ana Lopez', grade: 18 },
                { name: 'Carlos Sanchez', grade: 14 },
                { name: 'Maria Fernandez', grade: 16 },
                { name: 'Juan Perez', grade: 12 },
                { name: 'Yudith Pacco', grade: 20 }
            ];

            
            studentsData = studentsData.map(student => {
                return {
                    ...student,
                    esDestacado: student.grade > 15
                };
            });

            const context = {
                students: studentsData
            };
            const html = template(context);
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(html);
        });
    } else {
    res.statusCode = 404;
    res.end("<h1>404 - Página no encontrada</h1>");
  }
});

server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});