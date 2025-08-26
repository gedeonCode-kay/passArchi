const { v4: uuidv4 } = require('uuid');
const Joi = require('joi');
const { insertPassport } = require('../models/passportModel');

const schema = Joi.object({
  name: Joi.string().min(3).required(),
  birth_date: Joi.date().iso().required(),
  birth_place: Joi.string().required(),
  nationality: Joi.string().required(),
  sex: Joi.string().valid('M', 'F').required(),
  address: Joi.string().required(),
  photo: Joi.string().allow('').optional()
});

function generatePassport(req, res) {
  const { error, value } = schema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  const id = uuidv4().slice(0, 8).toUpperCase();
  const issue_date = new Date().toISOString().split('T')[0];

  const passportData = { ...value, id, issue_date };

  insertPassport(passportData, (err) => {
    if (err) return res.status(500).json({ error: 'Erreur lors de l\'enregistrement.' });
    res.status(201).json(passportData);
  });
}

module.exports = { generatePassport };
