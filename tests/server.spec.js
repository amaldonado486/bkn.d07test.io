const request = require("supertest");
const app = require("../index");

describe("Operaciones CRUD de cafes", () => {

  // 1. GET /cafes
  // Testea que la ruta GET /cafes devuelve un status code 200 y el tipo de dato recibido es un arreglo con por lo menos 1 objeto
  test("GET /cafes devuelve un status 200 y un arreglo con al menos un objeto", async () => {

    //const nuevoCafe = { id: 123, nombre: "Nuevo Café" };
    //const response = await request(app).post("/cafes").send(nuevoCafe);

    //const encontrado = response.body.find(cafe => cafe.id === nuevoCafe.id);
    //expect(encontrado).toBeDefined();
    //expect(encontrado.nombre).toBe(nuevoCafe.nombre);

    const response = await request(app).get("/cafes");
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeGreaterThan(0);
    expect(typeof response.body[0]).toBe("object");
  });

  // 2. DELETE /cafes/:id con ID inexistente
  // Comprueba que se obtiene un código 404 al intentar eliminar un café con un id que no existe 
  test("DELETE /cafes/:id con ID inexistente devuelve 404", async () => {
    const idInexistente = 99;
    const response = await request(app)
      .delete(`/cafes/${idInexistente}`)
      .set("Authorization", "token-valido"); // requiere header
    expect(response.status).toBe(404);
    expect(response.body.message).toBe("No se encontró ningún cafe con ese id");
  });

  // 3. POST /cafes agrega un nuevo café
  // Prueba que la ruta POST /cafes agrega un nuevo café y devuelve un código 201.
  test("POST /cafes agrega un nuevo café y devuelve 201", async () => {
    const nuevoCafe = { id: Math.floor(Math.random() * 1000), nombre: "New Café" };
    const response = await request(app).post("/cafes").send(nuevoCafe);
    expect(response.status).toBe(201);
    expect(response.body).toEqual(
      expect.arrayContaining([
        expect.objectContaining(nuevoCafe)
      ])
    );
  });

  // 4. PUT /cafes/:id con id diferente al del body
  test("PUT /cafes/:id devuelve 400 si el id del parámetro y del body no coinciden", async () => {
    const cafe = { id: 999, nombre: "Café Incorrecto" };
    const response = await request(app).put("/cafes/123").send(cafe);
    expect(response.status).toBe(400);
    expect(response.body.message).toBe("El id del parámetro no coincide con el id del café recibido");
  });

});
