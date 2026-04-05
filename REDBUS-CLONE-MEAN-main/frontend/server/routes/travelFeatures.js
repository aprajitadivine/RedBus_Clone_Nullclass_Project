const express = require("express");
const router = express.Router();
const travelFeaturesController = require("../controller/travelFeaturesController");

router.get("/api/flights/status/:flightNumber", travelFeaturesController.getFlightStatus);
router.post(
  "/api/flights/status/:flightNumber/notifications",
  travelFeaturesController.subscribeFlightNotifications
);

router.get("/api/inventory/seat-map/:tripId", travelFeaturesController.getSeatMap);
router.get("/api/inventory/room-grid/:hotelId", travelFeaturesController.getRoomGrid);
router.post(
  "/api/inventory/preferences/:customerId",
  travelFeaturesController.saveSelectionPreferences
);
router.get(
  "/api/inventory/preferences/:customerId",
  travelFeaturesController.getSelectionPreferences
);

router.get("/api/pricing/:routeId", travelFeaturesController.getDynamicPrice);
router.post("/api/pricing/freeze", travelFeaturesController.freezePrice);

module.exports = router;
