import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { url } from '../config';

@Injectable({ providedIn: 'root' })
export class ReviewService {

  baseUrl = `${url}api/reviews`;

  constructor(private http: HttpClient) {}

  addReview(data: any) {
    return this.http.post(`${this.baseUrl}/add`, data);
  }

  getReviews(routeId: string, sortBy: 'latest' | 'most-helpful' = 'latest') {
    return this.http.get(`${this.baseUrl}/${routeId}?sortBy=${sortBy}`);
  }

  voteHelpful(reviewId: string) {
    return this.http.patch(`${this.baseUrl}/${reviewId}/helpful`, {});
  }

  replyToReview(reviewId: string, data: { userId: string; username: string; message: string }) {
    return this.http.post(`${this.baseUrl}/${reviewId}/reply`, data);
  }

  flagReview(reviewId: string, reason: string) {
    return this.http.patch(`${this.baseUrl}/${reviewId}/flag`, { reason });
  }
}
