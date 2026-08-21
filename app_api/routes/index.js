const express = require("express");
const router = express.Router();

const { expressjwt: jwt } = require('express-jwt');

const authenticationController = require('../controllers/authentication');
const tripsController = require("../controllers/trips");

const auth = jwt({
  secret: process.env.JWT_SECRET,
  algorithms: ['HS256'],
  userProperty: 'payload'
});

router
  .route('/trips')
  .get(tripsController.tripsList)
  .post(auth, tripsController.tripsAddTrip);

router
  .route('/trips/:tripCode')
  .get(tripsController.tripsFindByCode)
  .put(auth, tripsController.tripsUpdateTrip);

router
  .route('/register')
  .post(authenticationController.register);

router
  .route('/login')
  .post(authenticationController.login);

module.exports = router;