const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const routesSchema = new Schema({
  departureLocation: {
    name: {
      type: String,
      required: true,
    },
    subLocations: { type: [String] },
  },
  arrivalLocation: {
    name: {
      type: String,
      required: true,
    },
    subLocations: { type: [String] },
  },
  duration: {
    type: Number,
    required: true,
  },
  averageRating: {
    type: Number,
    default: 0,
  },
  totalReviews: {
    type: Number,
    default: 0,
  },
});

module.exports = mongoose.model("Routes", routesSchema);
