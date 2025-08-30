
let students = [
  { 
        "id": 1,
        "name": "Juan Pérez",
        "grade": 20,
        "age": 23,
        "email": "juan.perez@ejemplo.com",
        "phone": "+51 987654321",
        "enrollmentNumber": "2025001",
        "course": "Diseño y Desarrollo de Software C24",
        "year": 3,
        "subjects": ["Algoritmos", "Bases de Datos", "Redes"],
        "gpa": 3.8,
        "status": "Activo",
        "admissionDate": "2022-03-01"
    },
    { 
        "id": 2,
        "name": "Ana Gómez",
        "grade": 18,
        "age": 22,
        "email": "ana.gomez@ejemplo.com",
        "phone": "+51 912345678",
        "enrollmentNumber": "2025002",
        "course": "Arquitectura de Plataformas",
        "year": 3,
        "subjects": ["Cálculo Avanzado", "Estructuras", "Diseño Arquitectónico"],
        "gpa": 3.5,
        "status": "Inactivo",
        "admissionDate": "2022-03-05"
    }
];

// Variable para generar IDs únicos y autoincrementales.
let nextId = 3;



// Función para OBTENER TODOS los estudiantes.
function getAll() {
  return students;
}

// Función para OBTENER UN estudiante por su ID.
function getById(id) {
  return students.find(s => s.id === id);
}

// Función para CREAR un nuevo estudiante.
function create(studentData) {
  // Creamos el nuevo objeto estudiante, asignándole un ID único.
  const newStudent = { id: nextId++, ...studentData };
  students.push(newStudent);
  return newStudent;
}

// Función para ACTUALIZAR un estudiante existente por su ID.
function update(id, updateData) {
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    // Fusionamos los datos antiguos con los nuevos.
    students[index] = { ...students[index], ...updateData };
    return students[index];
  }
  return null; // Retorna null si no se encuentra el estudiante.
}

// Función para ELIMINAR un estudiante por su ID.
function remove(id) {
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    // Eliminamos el estudiante del array.
    students.splice(index, 1);
    return true; // Retorna true si la eliminación fue exitosa.
  }
  return false; // Retorna false si no se encontró.
}



// Función para LISTAR estudiantes por su estado ('Activo' o 'Inactivo').
const listByStatus = (status) => {
    return students.filter(s => s.status.toLowerCase() === status.toLowerCase());
};

// Función para LISTAR estudiantes por su promedio.
const listByGrade = (gpa) => {
    return students.filter(s => s.gpa >= gpa);
};


module.exports = {
    getAll,
    getById,
    create,
    update,
    remove,
    listByStatus,
    listByGrade
};