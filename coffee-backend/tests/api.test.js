const request = require('supertest');
const express = require('express');
const productRoutes = require('../routes/productRoutes');
const orderRoutes = require('../routes/orderRoutes');
const errorHandler = require('../middleware/errorHandler');

const app = express();
app.use(express.json());

app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

app.use(errorHandler);

describe('API Тестування (Products & Orders)', () => {
    
    // тест 1: Успішне отримання меню
    it('GET /api/products повинен повертати статус 200 та масив товарів', async () => {
        const res = await request(app).get('/api/products');
        
        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBeTruthy();
    });

    // тест 2: Перевірка валідації товарів (Помилка 400)
    it('POST /api/products повинен повертати 400, якщо ціна не є числом', async () => {
        const res = await request(app).post('/api/products').send({
            name: 'Латте',
            price: 'текст_замість_числа' // навмисна помилка
        });
        
        expect(res.statusCode).toEqual(400);
        expect(res.body).toHaveProperty('errors');
    });

    // тест 3: Перевірка валідації замовлень (Помилка 400)
    it('POST /api/orders повинен повертати 400, якщо ім\'я клієнта порожнє', async () => {
        const res = await request(app).post('/api/orders').send({
            customerName: '', // навмисна помилка (порожнє ім'я)
            totalPrice: 150
        });
        
        expect(res.statusCode).toEqual(400);
    });

    // тест 4: Перевірка маршруту, якого не існує (Помилка 404)
    it('GET /api/unknown-route повинен повертати 404', async () => {
        const res = await request(app).get('/api/unknown-route');
        
        expect(res.statusCode).toEqual(404);
    });
});