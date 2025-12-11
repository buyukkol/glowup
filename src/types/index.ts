export interface User {
  id: string;
  username: string;
  email: string;
  role: 'user' | 'admin';
  createdAt: string;
  isBanned?: boolean;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  category: string;
  authorId: string;
  author: User;
  likeCount: number;
  commentCount: number;
  isLiked: boolean;
  createdAt: string;
  updatedAt: string;
  isRemoved?: boolean;
}

export interface Comment {
  id: string;
  content: string;
  postId: string;
  authorId: string;
  author: User;
  parentId: string | null;
  likeCount: number;
  isLiked: boolean;
  replies: Comment[];
  createdAt: string;
  updatedAt: string;
  isRemoved?: boolean;
}

export interface Report {
  id: string;
  reporterId: string;
  reporter: User;
  contentType: 'post' | 'comment';
  contentId: string;
  content?: Post | Comment;
  reason: string;
  status: 'pending' | 'dismissed' | 'resolved';
  createdAt: string;
  resolvedAt?: string;
  resolvedBy?: string;
}

export interface AdminMetrics {
  activeUsers: number;
  postsToday: number;
  pendingReports: number;
  totalPosts: number;
  totalComments: number;
}

export type ReportReason = 
  | 'spam'
  | 'harassment'
  | 'inappropriate'
  | 'misinformation'
  | 'other';
