import { Component, ViewChild } from '@angular/core';
import { GoogleMap } from '@angular/google-maps';

@Component({
  selector: 'app-route-planner',
  templateUrl: './route-planner.component.html'
})
export class RoutePlannerComponent {

  @ViewChild(GoogleMap) map!: GoogleMap;

  zoom = 6;
  center: google.maps.LatLngLiteral = { lat: 28.6139, lng: 77.2090 };

  origin = '';
  destination = '';
  waypoints: google.maps.DirectionsWaypoint[] = [];

  directionsService = new google.maps.DirectionsService();
  directionsRenderer = new google.maps.DirectionsRenderer();
  trafficLayer = new google.maps.TrafficLayer();

  ngAfterViewInit() {
    this.directionsRenderer.setMap(this.map.googleMap!);
    this.trafficLayer.setMap(this.map.googleMap!);
  }

  calculateRoute() {
    const request: google.maps.DirectionsRequest = {
      origin: this.origin,
      destination: this.destination,
      waypoints: this.waypoints,
      travelMode: google.maps.TravelMode.DRIVING,
      provideRouteAlternatives: true
    };

    this.directionsService.route(request, (result, status) => {
      if (status === 'OK') {
        this.directionsRenderer.setDirections(result);
      }
    });
  }

  addWaypoint(location: string) {
    this.waypoints.push({
      location: location,
      stopover: true
    });
  }
}
