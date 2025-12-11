import { Box, FormControl, FormLabel, Input, Stack } from '@chakra-ui/react';

import { CategoryChips } from '@/components/CategoryChips';

export function FeedFiltersBar({
  query,
  onQueryChange,
  categories,
  onCategoriesChange,
  allCategories
}: {
  query: string;
  onQueryChange: (next: string) => void;
  categories: string[];
  onCategoriesChange: (next: string[]) => void;
  allCategories: readonly string[];
}) {
  return (
    <Box borderWidth="1px" borderRadius="md" bg="white" p={4}>
      <Stack spacing={4}>
        <FormControl>
          <FormLabel>Search</FormLabel>
          <Input
            placeholder="Search posts"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
          />
        </FormControl>

        <FormControl>
          <FormLabel>Categories</FormLabel>
          <CategoryChips
            multiple
            categories={allCategories}
            value={categories}
            onChange={onCategoriesChange}
          />
        </FormControl>
      </Stack>
    </Box>
  );
}
