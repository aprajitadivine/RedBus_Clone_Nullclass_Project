export interface Booking {
    id?: string; // Optional if you are using MongoDB's default _id field
    customerId: string; // Assuming customerId is stored as ObjectId reference
    passengerDetails: Passenger[];
    email: string;
    phoneNumber: string;
    fare: number;
    status: string;
    bookingDate: string;
    busId: string; // Assuming busId is stored as ObjectId reference
    seats: number[];
    departureDetails: TripDetails;
    arrivalDetails: TripDetails;
    duration: string;
    isBusinessTravel?: boolean;
    businessDetails?: BusinessDetails;
    isInsurance?: boolean;
    isCovidDonated?: boolean;
    cancellation?: Cancellation;
    refund?: RefundDetails;
    seatSelection?: SeatSelection;
    roomSelection?: RoomSelection;
    pricing?: PricingMeta;
  }
  
  interface Passenger {
    name: string;
    gender: string;
    age: number;
  }
  
  interface TripDetails {
    city: string;
    location: string;
    time: number | string;
  }
  
  interface BusinessDetails {
    gst?: string;
    name?: string;
    address?: string;
    email?: string;
  }

  interface Cancellation {
    isCancelled: boolean;
    reason?: string;
    notes?: string;
    cancelledAt?: string;
  }

  interface RefundDetails {
    policyPercent: number;
    amount: number;
    status: 'not_applicable' | 'pending' | 'processing' | 'completed' | 'rejected';
    tracker: RefundTracker[];
  }

  interface RefundTracker {
    status: string;
    timestamp: string;
    note?: string;
  }

  interface SeatSelection {
    selectedSeatType?: string;
    isPremiumSeat?: boolean;
    premiumSeatSurcharge?: number;
    seatMapVersion?: string;
  }

  interface RoomSelection {
    roomType?: string;
    has3DPreview?: boolean;
  }

  interface PricingMeta {
    baseFare?: number;
    dynamicMultiplier?: number;
    demandTag?: string;
    finalFare?: number;
    isPriceFrozen?: boolean;
    frozenUntil?: string;
  }
  