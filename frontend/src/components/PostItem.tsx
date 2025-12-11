import { Badge, Box, HStack, Spacer, Text, VStack } from '@chakra-ui/react';

import type { Post } from '@/lib/api';

export function PostItem({ post }: { post: Post }) {
  const author = post.anonymous ? 'Anonymous' : post.authorName || 'Unknown';

  return (
    <Box borderWidth="1px" borderRadius="md" bg="white" p={4}>
      <VStack align="stretch" spacing={2}>
        <HStack>
          <Badge colorScheme="purple">{post.category}</Badge>
          {post.anonymous && <Badge colorScheme="gray">Anonymous</Badge>}
          <Spacer />
          <Text fontSize="sm" color="gray.500">
            {new Date(post.createdAt).toLocaleString()}
          </Text>
        </HStack>
        <Text fontSize="sm" color="gray.600">
          {author}
        </Text>
        <Text whiteSpace="pre-wrap">{post.content}</Text>
      </VStack>
    </Box>
  );
}
