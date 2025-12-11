import {
  Alert,
  AlertDescription,
  AlertIcon,
  Box,
  Button,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Stack,
  Text
} from '@chakra-ui/react';
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { useAuth } from '@/context/AuthContext';
import { getErrorMessage } from '@/lib/errors';

export function LoginPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as any)?.from?.pathname ?? '/feed';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <Box bg="white" borderWidth="1px" borderRadius="md" p={6}>
      <Stack spacing={4}>
        <Heading size="md">Log in</Heading>

        {error && (
          <Alert status="error">
            <AlertIcon />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <FormControl>
          <FormLabel>Email</FormLabel>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </FormControl>

        <FormControl>
          <FormLabel>Password</FormLabel>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </FormControl>

        <Button
          colorScheme="blue"
          isLoading={isSubmitting}
          onClick={async () => {
            setError(null);
            setIsSubmitting(true);
            try {
              await auth.login({ email: email.trim(), password });
              navigate(from, { replace: true });
            } catch (err) {
              setError(getErrorMessage(err));
            } finally {
              setIsSubmitting(false);
            }
          }}
        >
          Log in
        </Button>

        <Text fontSize="sm" color="gray.600">
          Don't have an account? <Link to="/signup">Sign up</Link>
        </Text>
      </Stack>
    </Box>
  );
}
