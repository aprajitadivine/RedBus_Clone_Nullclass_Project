const express = require('express');
const router = express.Router();
const axios = require('axios');

router.get('/route', async (req, res) => {
  const { origin, destination } = req.query;

  const response = await axios.get(
    `https://maps.googleapis.com/maps/api/directions/json`,
    {
      params: {
        origin,
        destination,
        key: process.env.GOOGLE_MAPS_KEY
      }
    }
  );

  res.json(response.data);
});

module.exports = router;
