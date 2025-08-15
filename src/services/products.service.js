import ProductModel from '../models/product.model.js';

export async function paginateProducts({ limit = 10, page = 1, sort, query }) {
  const filter = {};

  if (query) {
    const [key, value] = query.split(':');
    if (key === 'category') filter.category = value;
    if (key === 'status') filter.status = value === 'true';
  }

  const sortOptions = {};
  if (sort === 'asc') sortOptions.price = 1;
  if (sort === 'desc') sortOptions.price = -1;

  const result = await ProductModel.paginate(filter, {
    limit: Number(limit) || 10,
    page: Number(page) || 1,
    sort: Object.keys(sortOptions).length ? sortOptions : undefined,
    lean: true
  });

  return {
    status: 'success',
    payload: result.docs,
    totalPages: result.totalPages,
    prevPage: result.prevPage,
    nextPage: result.nextPage,
    page: result.page,
    hasPrevPage: result.hasPrevPage,
    hasNextPage: result.hasNextPage,
    prevLink: result.hasPrevPage ? `/api/products?page=${result.prevPage}` : null,
    nextLink: result.hasNextPage ? `/api/products?page=${result.nextPage}` : null
  };
}
