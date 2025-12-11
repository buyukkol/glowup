import { keepPreviousData, useMutation, useQuery } from '@tanstack/react-query';

import { useAuth } from '@/context/AuthContext';
import {
  api,
  type CreatePostInput,
  type GetPostsInput,
  type Paginated,
  type Post
} from '@/lib/api';
import { queryClient } from '@/lib/queryClient';

export type FeedFilters = GetPostsInput;

function randomId() {
  const uuid = globalThis.crypto?.randomUUID?.();
  if (uuid) return uuid;
  return Math.random().toString(36).slice(2);
}

export function postsQueryKey(filters: FeedFilters) {
  return ['posts', filters] as const;
}

export function usePosts(filters: FeedFilters) {
  const auth = useAuth();

  return useQuery({
    queryKey: postsQueryKey(filters),
    queryFn: () => api.getPosts(filters, auth.token ?? undefined),
    placeholderData: keepPreviousData
  });
}

function shouldInsertOptimistically(filters: FeedFilters, input: CreatePostInput) {
  if (filters.page !== 1) return false;

  if (filters.categories?.length && !filters.categories.includes(input.category)) {
    return false;
  }

  if (filters.q) {
    const q = filters.q.trim().toLowerCase();
    if (q && !input.content.toLowerCase().includes(q)) return false;
  }

  return true;
}

export function useCreatePost(filtersForOptimism: FeedFilters) {
  const auth = useAuth();

  return useMutation({
    mutationFn: async (input: CreatePostInput) => {
      if (!auth.token) throw new Error('Not authenticated');
      return api.createPost(auth.token, input);
    },
    onMutate: async (input) => {
      if (!shouldInsertOptimistically(filtersForOptimism, input)) return;

      const key = postsQueryKey(filtersForOptimism);
      await queryClient.cancelQueries({ queryKey: key });

      const previous = queryClient.getQueryData<Paginated<Post>>(key);

      const optimistic: Post = {
        id: `optimistic-${randomId()}`,
        content: input.content,
        category: input.category,
        anonymous: input.anonymous,
        authorName: input.anonymous ? null : auth.user?.name ?? null,
        createdAt: new Date().toISOString()
      };

      queryClient.setQueryData<Paginated<Post>>(key, (old) => {
        if (!old) {
          return {
            items: [optimistic],
            page: filtersForOptimism.page,
            pageSize: filtersForOptimism.pageSize,
            total: 1
          };
        }

        return {
          ...old,
          items: [optimistic, ...old.items],
          total: old.total + 1
        };
      });

      return { previous, optimisticId: optimistic.id };
    },
    onError: (_err, _input, ctx) => {
      if (!ctx) return;
      queryClient.setQueryData(postsQueryKey(filtersForOptimism), ctx.previous);
    },
    onSuccess: (created, _input, ctx) => {
      if (!ctx?.optimisticId) return;

      queryClient.setQueryData<Paginated<Post>>(postsQueryKey(filtersForOptimism), (old) => {
        if (!old) return old;
        return {
          ...old,
          items: old.items.map((p) => (p.id === ctx.optimisticId ? created : p))
        };
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    }
  });
}
