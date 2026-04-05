import { Component, OnInit } from '@angular/core';
import { PostService } from '../services/post.service';

@Component({
  selector: 'app-feed',
  templateUrl: './feed.component.html'
})
export class FeedComponent implements OnInit {

  posts: any[] = [];

  constructor(private postService: PostService) {}

  ngOnInit() {
    this.loadPosts();
  }

  loadPosts() {
    this.postService.getPosts().subscribe((res: any) => {
      this.posts = res;
    });
  }

  like(postId: string) {
    this.postService.likePost(postId).subscribe(() => {
      this.loadPosts();
    });
  }
}
