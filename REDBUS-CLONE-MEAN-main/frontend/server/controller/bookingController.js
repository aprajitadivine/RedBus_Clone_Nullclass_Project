const Booking = require("../models/booking");

const HOUR_IN_MS = 1000 * 60 * 60;

const getDepartureDateTime = (booking) => {
  const depDate = booking?.departureDetails?.date;
  const depTime = booking?.departureDetails?.time;

  if (!depDate) {
    return null;
  }

  const hour = Number(depTime || 0);
  const date = new Date(depDate);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  date.setHours(hour, 0, 0, 0);
  return date;
};

const getRefundPercentByPolicy = (hoursBeforeDeparture) => {
  if (hoursBeforeDeparture >= 24) return 100;
  if (hoursBeforeDeparture > 0) return 50;
  return 0;
};

exports.createBooking = async (req, res) => {
  try {
    const booking = new Booking(req.body);

    if (!booking.pricing?.baseFare) {
      booking.pricing = {
        ...(booking.pricing || {}),
        baseFare: booking.fare,
        finalFare: booking.fare,
      };
    }

    const saved = await booking.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: "Failed to create booking", error: err.message });
  }
};

exports.getBookingByCustomer = async (req, res) => {
  try {
    const bookings = await Booking.find({ customerId: req.params.id }).sort({ bookingDate: -1 });
    res.status(200).json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookings", error: err.message });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const { reason, notes, partialRefundAmount } = req.body;

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.cancellation?.isCancelled) {
      return res.status(400).json({ message: "Booking already cancelled" });
    }

    const departureDateTime = getDepartureDateTime(booking);
    const now = new Date();
    const hoursBeforeDeparture = departureDateTime
      ? (departureDateTime.getTime() - now.getTime()) / HOUR_IN_MS
      : 0;

    const policyPercent = getRefundPercentByPolicy(hoursBeforeDeparture);
    const maxRefundAmount = Number(((booking.fare * policyPercent) / 100).toFixed(2));
    const requestedPartial = Number(partialRefundAmount);
    const isPartialRefundRequested = Number.isFinite(requestedPartial) && requestedPartial >= 0;
    const refundAmount = isPartialRefundRequested
      ? Math.min(requestedPartial, maxRefundAmount)
      : maxRefundAmount;

    booking.status = "cancelled";
    booking.cancellation = {
      isCancelled: true,
      reason: reason || "other",
      notes: notes || "",
      cancelledAt: now,
    };

    booking.refund = {
      policyPercent,
      amount: refundAmount,
      status: refundAmount > 0 ? "pending" : "not_applicable",
      tracker: [
        {
          status: "pending",
          timestamp: now,
          note: `Policy ${policyPercent}% applied.${
            isPartialRefundRequested ? " Partial refund requested by user." : ""
          }`,
        },
      ],
    };

    await booking.save();

    return res.status(200).json({
      message: "Booking cancelled successfully",
      refund: booking.refund,
      cancellation: booking.cancellation,
    });
  } catch (err) {
    return res.status(500).json({ message: "Failed to cancel booking", error: err.message });
  }
};

exports.updateRefundStatus = async (req, res) => {
  try {
    const { status, note } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Refund status is required" });
    }

    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (!booking.refund) {
      booking.refund = {
        policyPercent: 0,
        amount: 0,
        status: "not_applicable",
        tracker: [],
      };
    }

    booking.refund.status = status;
    booking.refund.tracker = booking.refund.tracker || [];
    booking.refund.tracker.push({
      status,
      note: note || "",
      timestamp: new Date(),
    });

    await booking.save();
    return res.status(200).json(booking.refund);
  } catch (err) {
    return res.status(500).json({ message: "Failed to update refund status", error: err.message });
  }
};

exports.getRefundStatus = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    return res.status(200).json({
      bookingId: booking._id,
      status: booking.refund?.status || "not_applicable",
      policyPercent: booking.refund?.policyPercent || 0,
      amount: booking.refund?.amount || 0,
      tracker: booking.refund?.tracker || [],
    });
  } catch (err) {
    return res.status(500).json({ message: "Failed to fetch refund status", error: err.message });
  }
};
