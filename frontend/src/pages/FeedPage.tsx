import {
  Alert,
  AlertDescription,
  AlertIcon,
  Box,
  Center,
  Heading,
  Spinner,
  Stack
} from '@chakra-ui/react';
import { useMemo, useState } from 'react';

import { FeedFiltersBar } from '@/components/FeedFiltersBar';
import { PaginationControls } from '@/components/PaginationControls';
import { PostComposer } from '@/components/PostComposer';
import { PostList } from '@/components/PostList';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { type FeedFilters, useCreatePost, usePosts } from '@/hooks/usePosts';
import { CATEGORIES } from '@/lib/categories';
import { getErrorMessage } from '@/lib/errors';

export function FeedPage() {
  const [q, setQ] = useState('');
  const debouncedQ = useDebouncedValue(q, 300);

  const [categories, setCategories] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const filters = useMemo<FeedFilters>(
    () => ({
      q: debouncedQ.trim() ? debouncedQ.trim() : undefined,
      categories: categories.length ? categories : undefined,
      page,
      pageSize
    }),
    [categories, debouncedQ, page, pageSize]
  );

  const postsQuery = usePosts(filters);
  const createPost = useCreatePost(filters);

  return (
    <Stack spacing={4}>
      <Heading size="md">Feed</Heading>

      <PostComposer
        categories={CATEGORIES}
        onSubmit={(input) => createPost.mutate(input)}
        isSubmitting={createPost.isPending}
        error={createPost.error ? getErrorMessage(createPost.error) : null}
      />

      <FeedFiltersBar
        query={q}
        onQueryChange={(next) => {
          setQ(next);
          setPage(1);
        }}
        categories={categories}
        onCategoriesChange={(next) => {
          setCategories(next);
          setPage(1);
        }}
        allCategories={CATEGORIES}
      />

      <Box>
        {postsQuery.isPending ? (
          <Center py={12}>
            <Spinner />
          </Center>
        ) : postsQuery.isError ? (
          <Alert status="error">
            <AlertIcon />
            <AlertDescription>{getErrorMessage(postsQuery.error)}</AlertDescription>
          </Alert>
        ) : (
          <Stack spacing={4}>
            <PostList posts={postsQuery.data?.items ?? []} />
            <PaginationControls
              page={filters.page}
              pageSize={filters.pageSize}
              total={postsQuery.data?.total ?? 0}
              onPageChange={setPage}
            />
          </Stack>
        )}
      </Box>
    </Stack>
  );
}
