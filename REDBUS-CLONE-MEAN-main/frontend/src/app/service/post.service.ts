import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class PostService {
  baseUrl = 'http://localhost:3000/api/posts';

  constructor(private http: HttpClient) {}

  getPosts() {
    return this.http.get(`${this.baseUrl}/all`);
  }

  createPost(data: any) {
    return this.http.post(`${this.baseUrl}/create`, data);
  }

  likePost(id: string) {
    return this.http.put(`${this.baseUrl}/like/${id}`, {});
  }
}
