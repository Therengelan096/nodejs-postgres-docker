const express = require('express');
const OrderService = require('../services/order.service');
const validatorHandler = require('../middlewares/validator.handler');
const { getOrderSchema } = require('../schemas/order.schema');

const router = express.Router();
const service = new OrderService();

router.get('/', async (req, res, next) => {
  try {
    const orders = await service.find();
    res.json(orders);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', validatorHandler(getOrderSchema, 'params'), async (req, res, next) => {
  try {
    const order = await service.findOne(req.params.id);
    res.json(order);
  } catch (error) {
    next(error);
  }
});

module.exports = router;
