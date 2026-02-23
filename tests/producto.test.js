import request from 'supertest';
import app from '../app.js';
import mongoose from 'mongoose';
import Producto from '../models/producto.js';

describe('Producto API', () => {
    let productoId;

    beforeAll(async () => {
        // Esperar a que la conexión se establezca si es necesario
        // app.js ya llama a conectarDB()
        await Producto.deleteMany({});
    });

    afterAll(async () => {
        await mongoose.connection.close();
    });

    const mockProducto = {
        codigo: 12345,
        nombre: 'Camiseta de prueba',
        precio: 25000,
        categoria: 'Ropa'
    };

    test('Debe crear un nuevo producto (POST /api/productos)', async () => {
        const response = await request(app)
            .post('/api/productos')
            .send(mockProducto);

        expect(response.status).toBe(201);
        expect(response.body.nombre).toBe(mockProducto.nombre);
        expect(response.body.codigo).toBe(mockProducto.codigo);
        productoId = response.body._id;
    });

    test('Debe obtener todos los productos (GET /api/productos)', async () => {
        const response = await request(app).get('/api/productos');
        expect(response.status).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThan(0);
    });

    test('Debe obtener un producto por ID (GET /api/productos/:id)', async () => {
        const response = await request(app).get(`/api/productos/${productoId}`);
        expect(response.status).toBe(200);
        expect(response.body._id).toBe(productoId);
    });

    test('Debe actualizar un producto (PUT /api/productos/:id)', async () => {
        const updatedData = { precio: 30000 };
        const response = await request(app)
            .put(`/api/productos/${productoId}`)
            .send(updatedData);

        expect(response.status).toBe(200);
        expect(response.body.producto.precio).toBe(30000);
    });

    test('Debe fallar al crear un producto con código duplicado', async () => {
        const response = await request(app)
            .post('/api/productos')
            .send(mockProducto);

        expect(response.status).toBe(400);
        expect(response.body.error).toBeDefined();
    });

    test('Debe eliminar un producto (DELETE /api/productos/:id)', async () => {
        const response = await request(app).delete(`/api/productos/${productoId}`);
        expect(response.status).toBe(200);
        expect(response.body.mensaje).toBe('Producto eliminado');

        // Verificar que ya no existe
        const checkResponse = await request(app).get(`/api/productos/${productoId}`);
        expect(checkResponse.status).toBe(404);
    });
});
