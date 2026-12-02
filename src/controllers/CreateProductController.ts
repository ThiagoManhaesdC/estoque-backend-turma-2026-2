import type { FastifyRequest, FastifyReply } from 'fastify';
import type { CreateProductUsecaseInterface } from '../usecases/CreateProductUsecase';
import { InfrastructureError } from '../InfrastructureError';

export class CreateProductController {

    private createProductUsecase: CreateProductUsecaseInterface;

    constructor(createProductUsecase: CreateProductUsecaseInterface) {
        this.createProductUsecase = createProductUsecase;
    }

    public async handle(request: FastifyRequest, reply: FastifyReply): Promise<void> {
        if (request.body === undefined) {
            reply.status(400).send({ error: 'Request body is required' });
            return;
        }

        const { barcode, name } = request.body as { barcode: string; name: string };

        const result = this.createProductUsecase.execute(barcode, name);

        if (result instanceof InfrastructureError) {
            reply.status(500).send({ error: result.message });
            return;
        }

        if (result instanceof Error) {
            reply.status(400).send({ error: result.message });
            return;
        }

        reply.status(201).send(result);
    }
}