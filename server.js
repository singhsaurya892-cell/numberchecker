const express = require('express');
const path = require('path');
const { parsePhoneNumber } = require('libphonenumber-js');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

// API route
app.post('/api/number', (req, res) => {
  const { phone } = req.body;

  try {
    const phoneNumber = parsePhoneNumber(phone, 'IN');

    if (!phoneNumber.isValid()) {
      return res.json({ error: 'Invalid number' });
    }

    res.json({
      number: phoneNumber.number,
      country: phoneNumber.country,
      valid: phoneNumber.isValid(),
      type: phoneNumber.getType()
    });

  } catch (err) {
    res.json({ error: 'Invalid format or unsupported number' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});