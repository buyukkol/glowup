import { apiClient } from './client';
import { Post, Comment } from '../types';

export const postsApi = {
  getPost: (id: string) => 
    apiClient.get<Post>(`/posts/${id}`).then(res => res.data),

  getPosts: (category?: string) => 
    apiClient.get<Post[]>('/posts', { params: { category } }).then(res => res.data),

  createPost: (data: { title: string; content: string; category: string }) =>
    apiClient.post<Post>('/posts', data).then(res => res.data),

  deletePost: (id: string) =>
    apiClient.delete(`/posts/${id}`).then(res => res.data),

  likePost: (id: string) =>
    apiClient.post(`/posts/${id}/like`).then(res => res.data),

  unlikePost: (id: string) =>
    apiClient.delete(`/posts/${id}/like`).then(res => res.data),

  getComments: (postId: string) =>
    apiClient.get<Comment[]>(`/posts/${postId}/comments`).then(res => res.data),

  createComment: (postId: string, data: { content: string; parentId?: string | null }) =>
    apiClient.post<Comment>(`/posts/${postId}/comments`, data).then(res => res.data),

  deleteComment: (postId: string, commentId: string) =>
    apiClient.delete(`/posts/${postId}/comments/${commentId}`).then(res => res.data),

  likeComment: (commentId: string) =>
    apiClient.post(`/comments/${commentId}/like`).then(res => res.data),

  unlikeComment: (commentId: string) =>
    apiClient.delete(`/comments/${commentId}/like`).then(res => res.data),
};
