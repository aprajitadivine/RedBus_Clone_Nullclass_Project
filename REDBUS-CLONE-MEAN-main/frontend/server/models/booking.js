const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const bookingSchema = new Schema({
  customerId: {
    type: String,
    required: true,
  },
  passengerDetails: [
    {
      name: { type: String, required: true },
      gender: { type: String, required: true },
      age: { type: Number, required: true },
    },
  ],
  email: {
    type: String,
    required: true,
  },
  phoneNumber: {
    type: String,
    required: true,
  },
  fare: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    required: true,
  },
  bookingDate: {
    type: String,
    required: true,
  },
  busId: {
    type: String,
    required: true,
  },
  seats: {
    type: [Number],
    required: true,
  },
  departureDetails: {
    city: { type: String, required: true },
    time: { type: Number, required: true },
    date: { type: String, required: true },
  },
  arrivalDetails: {
    city: { type: String, required: true },
    time: { type: String, required: true },
    date: { type: String, required: true },
  },
  duration: {
    type: String,
    required: true,
  },
  isBusinessTravel: {
    type: Boolean,
    required: false,
  },
  businessDetails: {
    gst: { type: String, required: false },
    name: { type: String, required: false },
    address: { type: String, required: false },
    email: { type: String, required: false },
  },
  isInsurance: {
    type: Boolean,
    required: false,
  },
  isCovidDonated: {
    type: Boolean,
    required: false,
  },
  cancellation: {
    isCancelled: { type: Boolean, default: false },
    reason: {
      type: String,
      enum: [
        "change_of_plan",
        "price_issue",
        "booking_mistake",
        "medical_emergency",
        "other",
      ],
      required: false,
    },
    notes: { type: String, required: false },
    cancelledAt: { type: Date, required: false },
  },
  refund: {
    policyPercent: { type: Number, default: 0 },
    amount: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["not_applicable", "pending", "processing", "completed", "rejected"],
      default: "not_applicable",
    },
    tracker: [
      {
        status: { type: String, required: true },
        timestamp: { type: Date, default: Date.now },
        note: { type: String, required: false },
      },
    ],
  },
  seatSelection: {
    selectedSeatType: { type: String, required: false },
    isPremiumSeat: { type: Boolean, default: false },
    premiumSeatSurcharge: { type: Number, default: 0 },
    seatMapVersion: { type: String, default: "v1" },
  },
  roomSelection: {
    roomType: { type: String, required: false },
    has3DPreview: { type: Boolean, default: false },
  },
  pricing: {
    baseFare: { type: Number, required: false },
    dynamicMultiplier: { type: Number, default: 1 },
    demandTag: { type: String, required: false },
    finalFare: { type: Number, required: false },
    isPriceFrozen: { type: Boolean, default: false },
    frozenUntil: { type: Date, required: false },
  },
});

module.exports = mongoose.model("Bookings", bookingSchema);