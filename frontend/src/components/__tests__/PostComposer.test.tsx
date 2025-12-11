import { ChakraProvider } from '@chakra-ui/react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { PostComposer } from '@/components/PostComposer';

describe('PostComposer', () => {
  it('submits trimmed content with chosen category and anonymity', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();

    render(
      <ChakraProvider>
        <PostComposer
          categories={['General', 'Tech']}
          onSubmit={onSubmit}
          isSubmitting={false}
        />
      </ChakraProvider>
    );

    await user.type(screen.getByPlaceholderText("What's on your mind?"), '  hello  ');
    await user.click(screen.getByRole('button', { name: 'Tech' }));
    await user.click(screen.getByLabelText('Post anonymously'));
    await user.click(screen.getByRole('button', { name: 'Post' }));

    expect(onSubmit).toHaveBeenCalledWith({
      content: 'hello',
      category: 'Tech',
      anonymous: true
    });
  });
});
