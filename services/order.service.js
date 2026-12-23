const boom = require('@hapi/boom');
const pool = require('../libs/postgres.pool');

class OrderService {

  constructor(){
  }
  async create(data) {
    return data;
  }

  async find() {
    const result = await pool.query('SELECT * FROM orders ORDER BY id');
    return result.rows;
  }

  async findOne(id) {
    const result = await pool.query('SELECT * FROM orders WHERE id = $1', [id]);
    if (result.rowCount === 0) {
      throw boom.notFound('order not found');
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

module.exports = OrderService;
