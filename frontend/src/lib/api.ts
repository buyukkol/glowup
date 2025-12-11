export type User = {
  id: string;
  email: string;
  name: string;
  bio?: string | null;
};

export type Post = {
  id: string;
  content: string;
  category: string;
  anonymous: boolean;
  authorName?: string | null;
  createdAt: string;
};

export type Paginated<T> = {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
};

export type SignupInput = {
  name: string;
  email: string;
  password: string;
};

export type LoginInput = {
  email: string;
  password: string;
};

export type UpdateProfileInput = {
  name: string;
  bio?: string;
};

export type GetPostsInput = {
  q?: string;
  categories?: string[];
  page: number;
  pageSize: number;
};

export type CreatePostInput = {
  content: string;
  category: string;
  anonymous: boolean;
};

export class ApiError extends Error {
  status: number;
  details?: unknown;

  constructor(message: string, status: number, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL ?? '/api';

async function request<T>(
  path: string,
  options: RequestInit & { token?: string } = {}
): Promise<T> {
  const { token, headers, ...rest } = options;

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(headers ?? {})
    }
  });

  const contentType = res.headers.get('content-type');
  const isJson = contentType?.includes('application/json');
  const body = isJson ? await res.json().catch(() => undefined) : undefined;

  if (!res.ok) {
    const message =
      (body as any)?.message || res.statusText || 'Request failed';
    throw new ApiError(message, res.status, body);
  }

  return body as T;
}

export const api = {
  async signup(input: SignupInput): Promise<{ token: string; user: User }> {
    return request('/auth/signup', { method: 'POST', body: JSON.stringify(input) });
  },

  async login(input: LoginInput): Promise<{ token: string; user: User }> {
    return request('/auth/login', { method: 'POST', body: JSON.stringify(input) });
  },

  async me(token: string): Promise<User> {
    return request('/me', { method: 'GET', token });
  },

  async updateMe(token: string, input: UpdateProfileInput): Promise<User> {
    return request('/me', { method: 'PUT', token, body: JSON.stringify(input) });
  },

  async getPosts(input: GetPostsInput, token?: string): Promise<Paginated<Post>> {
    const params = new URLSearchParams();
    params.set('page', String(input.page));
    params.set('pageSize', String(input.pageSize));
    if (input.q) params.set('q', input.q);
    if (input.categories?.length) params.set('categories', input.categories.join(','));

    return request(`/posts?${params.toString()}`, { method: 'GET', token });
  },

  async createPost(token: string, input: CreatePostInput): Promise<Post> {
    return request('/posts', { method: 'POST', token, body: JSON.stringify(input) });
  }
};
