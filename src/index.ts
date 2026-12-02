import fastify from 'fastify';
import { SqliteConnection } from './repositories/SqliteConnection';
import { ProductRepository } from './repositories/ProductRepository';
import { CreateProductUsecase } from './usecases/CreateProductUsecase';
import { CreateProductController } from './controllers/CreateProductController';

const app = fastify();

const sqliteConnection = new SqliteConnection("db/estoque.sqlite");
const productRepository = new ProductRepository(sqliteConnection);
const createProductUsecase = new CreateProductUsecase(productRepository);
const createProductController = new CreateProductController(createProductUsecase);

app.post('/products', async (request, reply) => {
  await createProductController.handle(request, reply);
});

app.listen({ port: 3000 }, (err, address) => {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log(`Server listening at ${address}`);
});