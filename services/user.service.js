const boom = require('@hapi/boom');
const {models} = require('../libs/sequelize');

function toPublicUser(user) {
  const result = user.get({ plain: true });
  delete result.password;
  return result;
}

class UserService {
  constructor() {}

  async create(data) {
    const newUser = await models.User.create(data);
    return toPublicUser(newUser);
  }

  async find() {
    return models.User.findAll({
      attributes: { exclude: ['password'] },
    });
  }

  async findOne(id) {
    const user = await models.User.findByPk(id, {
      attributes: { exclude: ['password'] },
    });
    if (!user) {
      throw boom.notFound('user not found');
    }
    return user;
  }

  async update(id, changes) {
    const user = await this.findOne(id);
    await user.update(changes);
    return toPublicUser(user);
  }

  async delete(id) {
    const user = await this.findOne(id);
    await user.destroy();
    return { id };
  }
}

module.exports = UserService;
