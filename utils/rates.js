const express = require('express');
const router = express.Router();
const calculateDisbursementFee = require('./feeCalculator');

router.post('/rates', (req, res) => {
  try {
    const rates = calculateDisbursementFee(req.body);
    return res.json({ rates });
  } catch (err) {
    console.error('Rate calculation error:', err);
    return res.status(500).json({ rates: [] });
  }
});

module.exports = router;