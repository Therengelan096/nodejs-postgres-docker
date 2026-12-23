const boom = require('@hapi/boom');
const pool = require('../libs/postgres.pool');

class CategoryService {

  constructor(){
  }
  async create(data) {
    return data;
  }

  async find() {
    const result = await pool.query('SELECT * FROM categories ORDER BY id');
    return result.rows;
  }

  async findOne(id) {
    const result = await pool.query('SELECT * FROM categories WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      throw boom.notFound('category not found');
    }
    return result.rows[0];
  }

  async update(id, changes) {
    return {
      id,
      changes,
    };
  }

  async delete(id) {
    return { id };
  }

}

module.exports = CategoryService;
