import { Stack, Text } from '@chakra-ui/react';

import type { Post } from '@/lib/api';
import { PostItem } from '@/components/PostItem';

export function PostList({ posts }: { posts: Post[] }) {
  if (posts.length === 0) {
    return <Text color="gray.600">No posts found.</Text>;
  }

  return (
    <Stack spacing={4}>
      {posts.map((p) => (
        <PostItem key={p.id} post={p} />
      ))}
    </Stack>
  );
}
