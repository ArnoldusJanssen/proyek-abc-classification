class BaseService {
  constructor(model) {
    if (this.constructor === BaseService) throw new Error('BaseService adalah abstract class');
    this.model = model;
  }
  async findAll() { return this.model.findAll(); }
  async findAllWithCategory() { return this.model.findAll({ include: 'category' }); }
  async findById(id) { return this.model.findByPk(id); }
  async create(data) { return this.model.create(data); }
  async update(id, data) {
    const inst = await this.findById(id);
    return inst ? inst.update(data) : null;
  }
  async delete(id) { return (await this.model.destroy({ where: { id } })) > 0; }
  describe() { return 'Generic service'; } // polymorphism target
}

module.exports = BaseService;