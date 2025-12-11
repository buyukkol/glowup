import { Button, HStack, Text } from '@chakra-ui/react';

export function PaginationControls({
  page,
  pageSize,
  total,
  onPageChange
}: {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (next: number) => void;
}) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <HStack justify="space-between" pt={2}>
      <Button
        size="sm"
        onClick={() => onPageChange(Math.max(1, page - 1))}
        isDisabled={page <= 1}
      >
        Previous
      </Button>
      <Text fontSize="sm" color="gray.600">
        Page {page} of {totalPages}
      </Text>
      <Button
        size="sm"
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        isDisabled={page >= totalPages}
      >
        Next
      </Button>
    </HStack>
  );
}
