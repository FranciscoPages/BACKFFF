import { paginateProducts } from '../services/products.service.js';

export async function getProducts(req, res, next) {
  try {
    const { limit, page, sort, query } = req.query;
    const data = await paginateProducts({ limit, page, sort, query });
    res.json(data);
  } catch (err) {
    next(err);
  }
}
