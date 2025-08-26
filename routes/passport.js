const express = require('express');
const router = express.Router();
const { generatePassport } = require('../controllers/passportController');

router.post('/generate-passport', generatePassport);

module.exports = router;
