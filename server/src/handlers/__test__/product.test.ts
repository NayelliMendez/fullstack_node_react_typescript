import Request from "supertest";
import server from "../../server";


describe('POST /api/products', () => {

    it('should display validation errors', async () => {
        const response = await Request(server).post('/api/products').send({})
        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors).toHaveLength(4)

        expect(response.status).not.toBe(404)
        expect(response.body.errors).not.toHaveLength(2)
    })
    it('should validate that the price is greater than 0', async () => {
        const response = await Request(server).post('/api/products').send({
            name: "Monitor Curvo 34 Pulgadas",
            price: 0
        })
        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors).toHaveLength(1)

        expect(response.status).not.toBe(404)
        expect(response.body.errors).not.toHaveLength(2)
    })
    it('should create a new product', async () => {
        const response = await Request(server).post('/api/products').send({
            name: "Monitor Curvo 34 Pulgadas",
            price: 200,
        })

        expect(response.status).toBe(201)
        expect(response.body).toHaveProperty('data')

        expect(response.status).not.toBe(200)
        expect(response.status).not.toBe(404)
        expect(response.body).not.toHaveProperty('errors')

    })


})

describe('GET /api/products', () => {
    it('should check if api/products url exist', async () => {
        const response = await Request(server).get('/api/products')
        expect(response.status).not.toBe(404)
    })
    it('GET A JSON response whit products', async () => {
        const response = await Request(server).get('/api/products')
        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty('data')
        expect(response.header['content-type']).toMatch(/json/)
        expect(response.body.data).toHaveLength(1)
        expect(response.body).not.toHaveProperty('errors')
    })
})

describe('GET /api/products/:id', () => {
    it('should return a 404 response for a non-existent product', async () => {
        const productId = 200
        const response = await Request(server).get(`/api/products/${productId}`)
        expect(response.status).toBe(404)
        expect(response.body).toHaveProperty('error')
        expect(response.body.error).toBe('Producto no encontrado')
    })

    it('should check a valid ID in the URL', async () => {
        const response = await Request(server).get('/api/products/not-valid-url')
        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors).toHaveLength(1)
        expect(response.body.errors[0].msg).toBe('ID no válido')
    })


    it('get a JSON response for a single product ', async () => {
        const response = await Request(server).get('/api/products/1')
        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty('data')

    })
})

describe('PUT /api/products/:id', () => {
    it('should display validation error messages when updating a product', async () => {
        const response = await Request(server).put('/api/products/1').send({})
        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors).toBeTruthy()
        expect(response.body.errors).toHaveLength(5)

        expect(response.status).not.toBe(200)
        expect(response.body).not.toHaveProperty('data')
    })

    it('should validate that the price is greater that 0', async () => {
        const response = await Request(server).put('/api/products/1').send({
            name: "Monitor Nuevo - Actualizado",
            price: 0,
            availability: true
        })
        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors).toBeTruthy()
        expect(response.body.errors).toHaveLength(1)

        expect(response.status).not.toBe(200)
        expect(response.body).not.toHaveProperty('data')
    })
    //producto no existe
    it('should return a 404 response for a non-existent product', async () => {
        const productId = 200
        const response = await Request(server).put(`/api/products/${productId}`).send({
            name: "Monitor Nuevo - Actualizado",
            price: 330,
            availability: true
        })
        expect(response.status).toBe(404)
        expect(response.body.error).toBe('Producto no encontrado')


        expect(response.status).not.toBe(200)
        expect(response.body).not.toHaveProperty('data')

    })

    //cuando se edita correctamente
    it('should update an existing product with valid data', async () => {
        const response = await Request(server).put('/api/products/1').send({
            name: "Monitor Nuevo - Actualizado",
            price: 300,
            availability: true
        })
        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty('data')

        expect(response.status).not.toBe(404)
        expect(response.body).not.toHaveProperty('errors')
    })

})

describe('PATCH //api/products/:id', () => {
    it('should return a 404 response for a non-existent product', async () => {
        const productId = 200
        const response = await Request(server).patch(`/api/products/${productId}`)
        expect(response.status).toBe(404)
        expect(response.body.error).toBe('Producto no encontrado')


        expect(response.status).not.toBe(200)
        expect(response.body).not.toHaveProperty('data')

    })
    it('should update the product availability', async () => {
        const response = await Request(server).patch('/api/products/1')
        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty('data')
        expect(response.body.data.availability).toBe(false)

        expect(response.status).not.toBe(404)
        expect(response.status).not.toBe(400)
        expect(response.body).not.toHaveProperty('errors')

    })
})


describe('DELETE /api/products/:id', () => {
    it('should check a valid ID', async () => {
        const response = await Request(server).delete('/api/products/not-valid')
        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors).toHaveLength(1)
        expect(response.body.errors[0].msg).toBe('ID no válido')
    })
    it('should return a 404 response for a non-existent product', async () => {
        const productId = 200
        const response = await Request(server).delete(`/api/products/${productId}`)

        expect(response.status).toBe(404)
        expect(response.body.error).toBe('Producto no encontrado')


        expect(response.status).not.toBe(200)
        expect(response.body).not.toHaveProperty('data')
    })
    it('should delet a product', async () => {
        const response = await Request(server).delete('/api/products/1')
        expect(response.body.data).toBe('Producto Eliminado')
        expect(response.status).toBe(200)

        expect(response.status).not.toBe(404)
        expect(response.status).not.toBe(400)
    })
})

