post = {};

submit() {
  this.postService.createPost(this.post).subscribe(() => {
    alert('Posted!');
  });
}
