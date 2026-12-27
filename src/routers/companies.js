const express = require('express');
const { resolveByCode } = require('../models/companies');

const router = express.Router();

router.post('/resolve', async (req, res, next) => {
  try {
    const { company, branches } = await resolveByCode(req.body?.code);
    if (!company) {
      return res.status(404).json({ error: 'COMPANY_NOT_FOUND', code: 'COMPANY_NOT_FOUND' });
    }

    return res.json({ company, branches });
  } catch (error) {
    return next(error);
  }
});

module.exports = router;
