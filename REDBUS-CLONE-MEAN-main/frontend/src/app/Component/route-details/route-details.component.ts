import { Component, OnInit } from '@angular/core';
import { ReviewService } from '../../service/review.service';

@Component({
  selector: 'app-route-details',
  templateUrl: './route-details.component.html'
})
export class RouteDetailsComponent implements OnInit {

  routeId = 'ROUTE_ID_HERE';
  reviews: any[] = [];
  sortBy: 'latest' | 'most-helpful' = 'latest';

  newReview = {
    rating: 5,
    comment: '',
    photos: ''
  };

  replyDraft: { [key: string]: string } = {};

  constructor(private reviewService: ReviewService) {}

  ngOnInit() {
    this.loadReviews();
  }

  loadReviews() {
    this.reviewService.getReviews(this.routeId, this.sortBy)
      .subscribe((res: any) => {
        this.reviews = res;
      });
  }

  changeSort(sortBy: 'latest' | 'most-helpful') {
    this.sortBy = sortBy;
    this.loadReviews();
  }

  submitReview() {
    const photoList = this.newReview.photos
      ? this.newReview.photos.split(',').map((item) => item.trim()).filter(Boolean)
      : [];

    const data = {
      routeId: this.routeId,
      rating: this.newReview.rating,
      comment: this.newReview.comment,
      photos: photoList,
      userId: '123',
      username: 'User'
    };

    this.reviewService.addReview(data).subscribe(() => {
      this.newReview.comment = '';
      this.newReview.photos = '';
      this.loadReviews();
    });
  }

  markHelpful(reviewId: string) {
    this.reviewService.voteHelpful(reviewId).subscribe(() => this.loadReviews());
  }

  flagReview(reviewId: string) {
    this.reviewService
      .flagReview(reviewId, 'inappropriate_content')
      .subscribe(() => this.loadReviews());
  }

  reply(reviewId: string) {
    const message = (this.replyDraft[reviewId] || '').trim();
    if (!message) {
      return;
    }

    this.reviewService
      .replyToReview(reviewId, {
        userId: '123',
        username: 'User',
        message,
      })
      .subscribe(() => {
        this.replyDraft[reviewId] = '';
        this.loadReviews();
      });
  }
}
