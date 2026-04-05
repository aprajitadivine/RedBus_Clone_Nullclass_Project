const freezeStore = new Map();
const preferenceStore = new Map();

const mockFlightStatuses = {
  AI202: {
    flightNumber: "AI202",
    status: "Delayed by 1h",
    delayReason: "Air traffic congestion",
    estimatedArrival: new Date(Date.now() + 1000 * 60 * 60 * 2).toISOString(),
    pushNotificationEnabled: true,
    updatedAt: new Date().toISOString(),
  },
  UK811: {
    flightNumber: "UK811",
    status: "On Time",
    delayReason: "",
    estimatedArrival: new Date(Date.now() + 1000 * 60 * 60 * 1.2).toISOString(),
    pushNotificationEnabled: false,
    updatedAt: new Date().toISOString(),
  },
};

const defaultSeatMap = {
  seatMapType: "flight",
  premiumSeatSurchargePercent: 30,
  rows: [
    { row: "1", seats: [{ id: "1A", premium: true }, { id: "1B", premium: true }, { id: "1C", premium: true }, { id: "1D", premium: true }] },
    { row: "2", seats: [{ id: "2A", premium: false }, { id: "2B", premium: false }, { id: "2C", premium: false }, { id: "2D", premium: false }] },
    { row: "3", seats: [{ id: "3A", premium: false }, { id: "3B", premium: false }, { id: "3C", premium: false }, { id: "3D", premium: false }] },
  ],
};

const defaultRoomGrid = {
  roomMapType: "hotel",
  roomTypes: [
    { type: "Standard", priceDeltaPercent: 0, has3DPreview: false },
    { type: "Deluxe", priceDeltaPercent: 20, has3DPreview: true },
    { type: "Suite", priceDeltaPercent: 45, has3DPreview: true },
  ],
};

const computeDemandMultiplier = (date) => {
  const travelDate = new Date(date);
  const month = travelDate.getMonth() + 1;
  const day = travelDate.getDay();

  const isHolidaySeason = [5, 6, 10, 11, 12].includes(month);
  const isWeekend = day === 0 || day === 6;

  if (isHolidaySeason) return { multiplier: 1.2, demandTag: "holiday_peak" };
  if (isWeekend) return { multiplier: 1.1, demandTag: "weekend_peak" };
  return { multiplier: 1.0, demandTag: "normal" };
};

const buildPriceHistory = (basePrice) => {
  const points = [];
  for (let i = 6; i >= 0; i -= 1) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const drift = 0.9 + Math.random() * 0.3;

    points.push({
      date: date.toISOString().split("T")[0],
      price: Number((basePrice * drift).toFixed(2)),
    });
  }
  return points;
};

exports.getFlightStatus = async (req, res) => {
  const key = (req.params.flightNumber || "").toUpperCase();
  const status = mockFlightStatuses[key] || {
    flightNumber: key,
    status: "Scheduled",
    delayReason: "",
    estimatedArrival: new Date(Date.now() + 1000 * 60 * 60 * 2).toISOString(),
    pushNotificationEnabled: false,
    updatedAt: new Date().toISOString(),
  };

  return res.status(200).json(status);
};

exports.subscribeFlightNotifications = async (req, res) => {
  const key = (req.params.flightNumber || "").toUpperCase();
  const { enabled } = req.body;

  if (!mockFlightStatuses[key]) {
    mockFlightStatuses[key] = {
      flightNumber: key,
      status: "Scheduled",
      delayReason: "",
      estimatedArrival: new Date(Date.now() + 1000 * 60 * 60 * 2).toISOString(),
      pushNotificationEnabled: Boolean(enabled),
      updatedAt: new Date().toISOString(),
    };
  } else {
    mockFlightStatuses[key].pushNotificationEnabled = Boolean(enabled);
    mockFlightStatuses[key].updatedAt = new Date().toISOString();
  }

  return res.status(200).json(mockFlightStatuses[key]);
};

exports.getSeatMap = async (req, res) => {
  return res.status(200).json({
    tripId: req.params.tripId,
    ...defaultSeatMap,
  });
};

exports.getRoomGrid = async (req, res) => {
  return res.status(200).json({
    hotelId: req.params.hotelId,
    ...defaultRoomGrid,
  });
};

exports.saveSelectionPreferences = async (req, res) => {
  const { customerId } = req.params;
  const payload = {
    seatPreference: req.body.seatPreference || null,
    roomPreference: req.body.roomPreference || null,
    updatedAt: new Date().toISOString(),
  };

  preferenceStore.set(customerId, payload);
  return res.status(200).json(payload);
};

exports.getSelectionPreferences = async (req, res) => {
  const { customerId } = req.params;
  const data = preferenceStore.get(customerId) || {
    seatPreference: null,
    roomPreference: null,
  };

  return res.status(200).json(data);
};

exports.getDynamicPrice = async (req, res) => {
  const routeId = req.params.routeId;
  const date = req.query.date || new Date().toISOString().split("T")[0];
  const basePrice = Number(req.query.basePrice || 1000);
  const demand = computeDemandMultiplier(date);
  const freeze = freezeStore.get(routeId);
  const now = new Date();

  const isFrozen = Boolean(freeze && new Date(freeze.frozenUntil) > now);
  const finalPrice = isFrozen
    ? freeze.frozenPrice
    : Number((basePrice * demand.multiplier).toFixed(2));

  return res.status(200).json({
    routeId,
    date,
    basePrice,
    multiplier: demand.multiplier,
    demandTag: demand.demandTag,
    finalPrice,
    isPriceFrozen: isFrozen,
    frozenUntil: freeze?.frozenUntil || null,
    priceHistory: buildPriceHistory(basePrice),
  });
};

exports.freezePrice = async (req, res) => {
  const { routeId, frozenPrice, holdMinutes } = req.body;

  if (!routeId || !frozenPrice) {
    return res.status(400).json({ message: "routeId and frozenPrice are required" });
  }

  const hold = Number(holdMinutes || 15);
  const frozenUntil = new Date(Date.now() + hold * 60 * 1000).toISOString();

  freezeStore.set(routeId, {
    frozenPrice: Number(frozenPrice),
    frozenUntil,
  });

  return res.status(200).json({
    routeId,
    frozenPrice: Number(frozenPrice),
    frozenUntil,
  });
};
