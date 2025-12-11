import { QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import type { Paginated, Post } from '@/lib/api';
import { api } from '@/lib/api';
import { queryClient } from '@/lib/queryClient';
import { postsQueryKey, useCreatePost, type FeedFilters } from '@/hooks/usePosts';

vi.mock('@/context/AuthContext', () => ({
  useAuth: () => ({
    token: 'test-token',
    user: { id: 'u1', email: 'a@example.com', name: 'Alice' }
  })
}));

describe('useCreatePost', () => {
  it('optimistically inserts on first page and replaces on success', async () => {
    const filters: FeedFilters = { page: 1, pageSize: 10 };

    queryClient.clear();

    const initial: Paginated<Post> = {
      items: [],
      page: 1,
      pageSize: 10,
      total: 0
    };

    queryClient.setQueryData(postsQueryKey(filters), initial);

    let resolve: ((p: Post) => void) | null = null;
    vi.spyOn(api, 'createPost').mockImplementation(async () => {
      return await new Promise<Post>((r) => {
        resolve = r;
      });
    });

    const wrapper = ({ children }: { children: React.ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );

    const { result } = renderHook(() => useCreatePost(filters), { wrapper });

    act(() => {
      result.current.mutate({
        content: 'hello',
        category: 'General',
        anonymous: false
      });
    });

    await act(async () => {
      await Promise.resolve();
    });

    const optimistic = queryClient.getQueryData<Paginated<Post>>(
      postsQueryKey(filters)
    );

    expect(optimistic?.items[0]?.content).toBe('hello');
    expect(optimistic?.total).toBe(1);

    act(() => {
      resolve?.({
        id: 'p1',
        content: 'hello',
        category: 'General',
        anonymous: false,
        authorName: 'Alice',
        createdAt: new Date().toISOString()
      });
    });

    await act(async () => {
      await Promise.resolve();
    });

    const after = queryClient.getQueryData<Paginated<Post>>(postsQueryKey(filters));
    expect(after?.items[0]?.id).toBe('p1');
  });
});
