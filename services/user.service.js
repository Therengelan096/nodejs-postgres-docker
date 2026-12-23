const boom = require('@hapi/boom');
const pool = require('../libs/postgres.pool');

class UserService {
  constructor() {}

  async create(data) {
    return data;
  }

  async find() {
    const result = await pool.query('SELECT id, email, role FROM users ORDER BY id');
    return result.rows;
  }

  async findOne(id) {
    const result = await pool.query(
      'SELECT id, email, role FROM users WHERE id = $1',
      [id]
    );
    if (result.rowCount === 0) {
      throw boom.notFound('user not found');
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

module.exports = UserService;
