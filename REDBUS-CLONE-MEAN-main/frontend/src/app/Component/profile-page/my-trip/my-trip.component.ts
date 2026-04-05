import { Component, Input } from '@angular/core';
import { BusService } from '../../../service/bus.service';
import { TravelFeaturesService } from '../../../service/travel-features.service';

@Component({
  selector: 'app-my-trip',
  templateUrl: './my-trip.component.html',
  styleUrl: './my-trip.component.css'
})
export class MyTripComponent  {
  @Input() booking:any

  cancellationReasons = [
    { value: 'change_of_plan', label: 'Change of plans' },
    { value: 'price_issue', label: 'Price issue' },
    { value: 'booking_mistake', label: 'Booking mistake' },
    { value: 'medical_emergency', label: 'Medical emergency' },
    { value: 'other', label: 'Other' },
  ];

  cancellationSelection: { [key: string]: { reason: string; notes: string; partialRefundAmount: number | null } } = {};
  refundStatusMap: { [key: string]: any } = {};
  flightStatusMap: { [key: string]: any } = {};
  pricingMap: { [key: string]: any } = {};
  seatMap: any = null;
  roomGrid: any = null;
  savedPreference = { seatPreference: '', roomPreference: '' };
 

  imageArr = [
    {
      _id: { $oid: "6049b8a97501a24470b9a526" },
      images: "https://s3-ap-southeast-1.amazonaws.com/rb-plus/BI/APP/IND/WM/2323/1087/GW/DL/6fNUIf.jpeg"
    },
    // Other image objects...
    {
      _id: {
        $oid: "6049b8a97501a24470b9a527",
      },
      images:
        "https://s3-ap-southeast-1.amazonaws.com/rb-plus/BI/APP/IND/WM/2323/1087/GW/DL/6fNUIf.jpeg",
    },
    {
      _id: {
        $oid: "6049b8a97501a24470b9a528",
      },
      images:
        "https://s3-ap-southeast-1.amazonaws.com/rb-plus/BI/APP/IND/WM/9365/1087/GW/DL/hDsqel.jpeg",
    },
    {
      _id: {
        $oid: "6049b8a97501a24470b9a529",
      },
      images:
        "https://s3-ap-southeast-1.amazonaws.com/rb-plus/BI/APP/IND/WM/10/411/ST/L/penRe7.jpeg",
    },
    {
      _id: {
        $oid: "6049b8a97501a24470b9a52a",
      },
      images:
        "https://s3-ap-southeast-1.amazonaws.com/rb-plus/BI/APP/IND/WM/19449/814/FR/DL/PuizKJ.jpeg",
    },
    {
      _id: {
        $oid: "6049b8a97501a24470b9a52b",
      },
      images:
        "https://s3-ap-southeast-1.amazonaws.com/rb-plus/BI/APP/IND/WM/2323/450/OT/L/lejRej.jpeg",
    },
    {
      _id: {
        $oid: "6049b8a97501a24470b9a52c",
      },
      images:
        "https://s3-ap-southeast-1.amazonaws.com/rb-plus/BI/APP/IND/WM/2323/54/ST/DL/11XMg2.jpeg",
    },
    {
      _id: {
        $oid: "6049b8a97501a24470b9a52d",
      },
      images:
        "https://s3-ap-southeast-1.amazonaws.com/rb-plus/BI/APP/IND/WM/2323/16/OT/L/lejRej.jpeg",
    },
    {
      _id: {
        $oid: "6049b8a97501a24470b9a52e",
      },
      images:
        "https://s3-ap-southeast-1.amazonaws.com/rb-plus/BI/APP/IND/WM/2323/1087/GW/DL/6fNUIf.jpeg",
    },
    {
      _id: {
        $oid: "6049d3567501a24470b9a533",
      },
      images:
        "https://s3-ap-southeast-1.amazonaws.com/rb-plus/BI/APP/IND/WM/4957/54/FR/L/lejRej.jpeg",
    },
    {
      _id: {
        $oid: "604b8aedb3f0410d74d91bef",
      },
      images:
        "https://s3-ap-southeast-1.amazonaws.com/rb-plus/BI/APP/IND/WM/9365/1087/GW/DL/hDsqel.jpeg",
    },
    {
      _id: {
        $oid: "604b8aedb3f0410d74d91bf0",
      },
      images:
        "https://s3-ap-southeast-1.amazonaws.com/rb-plus/BI/APP/IND/WM/2323/1087/GW/DL/6fNUIf.jpeg",
    },
    {
      _id: {
        $oid: "604b8aedb3f0410d74d91bf1",
      },
      images:
        "https://s3-ap-southeast-1.amazonaws.com/rb-plus/BI/APP/IND/WM/2323/1087/GW/DL/6fNUIf.jpeg",
    },
    {
      _id: {
        $oid: "604b8aedb3f0410d74d91bf2",
      },
      images:
        "https://s3-ap-southeast-1.amazonaws.com/rb-plus/BI/APP/IND/WM/5483/35/FR/DL/AHGCEp.jpeg",
    },
    {
      _id: {
        $oid: "604b8aedb3f0410d74d91bf3",
      },
      images:
        "https://s3-ap-southeast-1.amazonaws.com/rb-plus/BI/APP/IND/WM/10/54/FR/L/lejRej.jpeg",
    },
    {
      _id: {
        $oid: "604b8aedb3f0410d74d91bf4",
      },
      images:
        "https://s3-ap-southeast-1.amazonaws.com/rb-plus/BI/APP/IND/WM/2323/420/SI/DL/RdzzBG.jpeg",
    },
    {
      _id: {
        $oid: "604b8aedb3f0410d74d91bf6",
      },
      images:
        "https://s3-ap-southeast-1.amazonaws.com/rb-plus/BI/APP/IND/WM/5483/35/FR/DL/AHGCEp.jpeg",
    },
    
    {
      _id: {
        $oid: "604b8aedb3f0410d74d91bf8",
      },
      images:
        "https://s3-ap-southeast-1.amazonaws.com/rb-plus/BI/APP/IND/WM/2323/1087/GW/DL/6fNUIf.jpeg",
    },
  ];


  randomimage:string=''
  constructor(
    private busService: BusService,
    private travelFeaturesService: TravelFeaturesService
  ) {}

  ngOnInit(){
    const randomindex=Math.floor(Math.random() * this.imageArr.length);
    this.randomimage=this.imageArr[randomindex].images

    this.loadSeatAndRoomOptions();
    this.bootstrapTripData();
  }

  bootstrapTripData() {
    (this.booking || []).forEach((trip: any) => {
      const bookingId = trip?._id;
      if (!bookingId) {
        return;
      }

      this.cancellationSelection[bookingId] = {
        reason: 'change_of_plan',
        notes: '',
        partialRefundAmount: null,
      };

      this.loadRefundStatus(bookingId);
      this.loadPricing(trip);

      const flightNumber = trip?.flightNumber || 'AI202';
      this.loadFlightStatus(bookingId, flightNumber);
    });
  }

  loadRefundStatus(bookingId: string) {
    this.busService.getRefundStatus(bookingId).subscribe({
      next: (status) => {
        this.refundStatusMap[bookingId] = status;
      },
      error: () => {
        this.refundStatusMap[bookingId] = null;
      },
    });
  }

  cancelTrip(bookingId: string) {
    const payload = this.cancellationSelection[bookingId];
    if (!payload?.reason) {
      return;
    }

    const cancelPayload = {
      reason: payload.reason,
      notes: payload.notes,
      partialRefundAmount: payload.partialRefundAmount || undefined
    };

    this.busService.cancelBooking(bookingId, cancelPayload).subscribe({
      next: () => this.loadRefundStatus(bookingId),
      error: (err) => console.error('Cancellation failed', err),
    });
  }

  loadFlightStatus(bookingId: string, flightNumber: string) {
    this.travelFeaturesService.getFlightStatus(flightNumber).subscribe({
      next: (status) => {
        this.flightStatusMap[bookingId] = status;
      },
      error: () => {
        this.flightStatusMap[bookingId] = null;
      },
    });
  }

  toggleFlightNotifications(bookingId: string, flightNumber: string, enabled: boolean) {
    this.travelFeaturesService.toggleFlightNotifications(flightNumber, enabled).subscribe({
      next: (status) => {
        this.flightStatusMap[bookingId] = status;
      },
    });
  }

  loadPricing(trip: any) {
    const bookingId = trip?._id;
    if (!bookingId) {
      return;
    }

    const routeId = trip?.busId || 'default-route';
    const tripDate = trip?.departureDetails?.date || new Date().toISOString().split('T')[0];
    const basePrice = Number(trip?.fare || 1000);

    this.travelFeaturesService.getDynamicPricing(routeId, tripDate, basePrice).subscribe({
      next: (pricing) => {
        this.pricingMap[bookingId] = pricing;
      },
    });
  }

  freezePrice(bookingId: string, routeId: string) {
    const price = this.pricingMap[bookingId]?.finalPrice;
    if (!price) {
      return;
    }

    this.travelFeaturesService.freezePrice(routeId, price, 15).subscribe({
      next: () => this.loadPricing({ _id: bookingId, busId: routeId, fare: price }),
    });
  }

  loadSeatAndRoomOptions() {
    this.travelFeaturesService.getSeatMap('mock-trip').subscribe((res) => {
      this.seatMap = res;
    });

    this.travelFeaturesService.getRoomGrid('mock-hotel').subscribe((res) => {
      this.roomGrid = res;
    });

    const user = sessionStorage.getItem('Loggedinuser');
    if (!user) {
      return;
    }

    const parsedUser = JSON.parse(user);
    this.travelFeaturesService.getSelectionPreferences(parsedUser._id).subscribe((res) => {
      this.savedPreference = {
        seatPreference: res?.seatPreference || '',
        roomPreference: res?.roomPreference || '',
      };
    });
  }

  savePreferences() {
    const user = sessionStorage.getItem('Loggedinuser');
    if (!user) {
      return;
    }

    const parsedUser = JSON.parse(user);
    this.travelFeaturesService
      .saveSelectionPreferences(parsedUser._id, this.savedPreference)
      .subscribe();
  }
}
