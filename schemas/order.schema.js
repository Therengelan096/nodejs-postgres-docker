const Joi = require('joi');

const getOrderSchema = Joi.object({
  id: Joi.number().integer().positive().required(),
});

module.exports = { getOrderSchema };