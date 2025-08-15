import express from 'express';
import morgan from 'morgan';
import { engine } from 'express-handlebars';
import path from 'node:path';
import productsApi from './routes/api/products.router.js';
import cartsApi from './routes/api/carts.router.js';
import viewsRouter from './routes/views.router.js';
import { errorHandler, notFoundHandler } from './middlewares/errorHandlers.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', path.resolve('src/views'));
app.use(express.static(path.resolve('public')));

app.use('/api/products', productsApi);
app.use('/api/carts', cartsApi);
app.use('/', viewsRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
