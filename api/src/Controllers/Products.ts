import { FastifyInstance } from 'fastify'
import { db } from '@/DB'
import { products } from '@/DB/schema'

export async function productsRoutes (app: FastifyInstance) {
    app.get('/', () => {
        return db.select().from(products).all()
    })

    app.post('/', async (request, reply) => {
        const body = request.body
        return reply.status(404).send(body)
    } )
}