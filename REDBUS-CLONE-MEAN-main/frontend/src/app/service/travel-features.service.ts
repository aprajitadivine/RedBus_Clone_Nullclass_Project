import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { url } from '../config';

@Injectable({ providedIn: 'root' })
export class TravelFeaturesService {
  private readonly baseUrl = url;

  constructor(private http: HttpClient) {}

  getFlightStatus(flightNumber: string): Observable<any> {
    return this.http.get(`${this.baseUrl}api/flights/status/${flightNumber}`);
  }

  toggleFlightNotifications(flightNumber: string, enabled: boolean): Observable<any> {
    return this.http.post(
      `${this.baseUrl}api/flights/status/${flightNumber}/notifications`,
      { enabled }
    );
  }

  getSeatMap(tripId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}api/inventory/seat-map/${tripId}`);
  }

  getRoomGrid(hotelId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}api/inventory/room-grid/${hotelId}`);
  }

  saveSelectionPreferences(
    customerId: string,
    payload: { seatPreference?: string; roomPreference?: string }
  ): Observable<any> {
    return this.http.post(`${this.baseUrl}api/inventory/preferences/${customerId}`, payload);
  }

  getSelectionPreferences(customerId: string): Observable<any> {
    return this.http.get(`${this.baseUrl}api/inventory/preferences/${customerId}`);
  }

  getDynamicPricing(routeId: string, date: string, basePrice: number): Observable<any> {
    return this.http.get(
      `${this.baseUrl}api/pricing/${routeId}?date=${date}&basePrice=${basePrice}`
    );
  }

  freezePrice(routeId: string, frozenPrice: number, holdMinutes = 15): Observable<any> {
    return this.http.post(`${this.baseUrl}api/pricing/freeze`, {
      routeId,
      frozenPrice,
      holdMinutes,
    });
  }
}
