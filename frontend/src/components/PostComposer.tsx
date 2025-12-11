import {
  Alert,
  AlertDescription,
  AlertIcon,
  Box,
  Button,
  FormControl,
  FormLabel,
  HStack,
  Spacer,
  Switch,
  Textarea,
  VStack
} from '@chakra-ui/react';
import { useMemo, useState } from 'react';

import { CategoryChips } from '@/components/CategoryChips';
import type { CreatePostInput } from '@/lib/api';

export function PostComposer({
  categories,
  onSubmit,
  isSubmitting,
  error
}: {
  categories: readonly string[];
  onSubmit: (input: CreatePostInput) => void;
  isSubmitting: boolean;
  error?: string | null;
}) {
  const [content, setContent] = useState('');
  const [category, setCategory] = useState(categories[0] ?? 'General');
  const [anonymous, setAnonymous] = useState(false);

  const canSubmit = useMemo(() => content.trim().length > 0, [content]);

  return (
    <Box borderWidth="1px" borderRadius="md" bg="white" p={4}>
      <VStack align="stretch" spacing={4}>
        {error && (
          <Alert status="error">
            <AlertIcon />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <FormControl>
          <FormLabel>Write a post</FormLabel>
          <Textarea
            placeholder="What's on your mind?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={4}
          />
        </FormControl>

        <FormControl>
          <FormLabel>Category</FormLabel>
          <CategoryChips
            categories={categories}
            value={category}
            onChange={(next) => setCategory(next)}
          />
        </FormControl>

        <HStack>
          <FormControl display="flex" alignItems="center">
            <Switch
              id="anonymous"
              isChecked={anonymous}
              onChange={(e) => setAnonymous(e.target.checked)}
              mr={2}
            />
            <FormLabel htmlFor="anonymous" mb={0}>
              Post anonymously
            </FormLabel>
          </FormControl>
          <Spacer />
          <Button
            colorScheme="blue"
            onClick={() => {
              if (!canSubmit) return;
              onSubmit({ content: content.trim(), category, anonymous });
              setContent('');
            }}
            isLoading={isSubmitting}
            isDisabled={!canSubmit}
          >
            Post
          </Button>
        </HStack>
      </VStack>
    </Box>
  );
}
