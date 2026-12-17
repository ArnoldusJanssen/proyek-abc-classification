const BaseService = require('./BaseService');
const Product = require('../models/Product');

class ProductService extends BaseService {
  constructor() { super(Product); }
  describe() { return 'ProductService: CRUD lengkap model Product'; } // override
}

module.exports = new ProductService();