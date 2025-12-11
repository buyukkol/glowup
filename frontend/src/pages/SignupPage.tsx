import {
  Alert,
  AlertDescription,
  AlertIcon,
  Box,
  Button,
  FormControl,
  FormErrorMessage,
  FormLabel,
  Heading,
  Input,
  Stack,
  Text
} from '@chakra-ui/react';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { PasswordRules } from '@/components/PasswordRules';
import { useAuth } from '@/context/AuthContext';
import { getErrorMessage } from '@/lib/errors';
import { isPasswordValid } from '@/lib/validation';

export function SignupPage() {
  const auth = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const passwordError = useMemo(() => {
    if (!password) return null;
    return isPasswordValid(password) ? null : 'Password does not meet requirements.';
  }, [password]);

  const confirmError = useMemo(() => {
    if (!confirmPassword) return null;
    return password === confirmPassword ? null : 'Passwords do not match.';
  }, [confirmPassword, password]);

  return (
    <Box bg="white" borderWidth="1px" borderRadius="md" p={6}>
      <Stack spacing={4}>
        <Heading size="md">Sign up</Heading>

        {error && (
          <Alert status="error">
            <AlertIcon />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <FormControl>
          <FormLabel>Name</FormLabel>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </FormControl>

        <FormControl>
          <FormLabel>Email</FormLabel>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </FormControl>

        <FormControl isInvalid={Boolean(passwordError)}>
          <FormLabel>Password</FormLabel>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
          />
          <FormErrorMessage>{passwordError}</FormErrorMessage>
        </FormControl>
        <PasswordRules password={password} />

        <FormControl isInvalid={Boolean(confirmError)}>
          <FormLabel>Confirm password</FormLabel>
          <Input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
          />
          <FormErrorMessage>{confirmError}</FormErrorMessage>
        </FormControl>

        <Button
          colorScheme="blue"
          isLoading={isSubmitting}
          isDisabled={
            !name.trim() ||
            !email.trim() ||
            !password ||
            !confirmPassword ||
            Boolean(passwordError) ||
            Boolean(confirmError)
          }
          onClick={async () => {
            setError(null);
            setIsSubmitting(true);
            try {
              await auth.signup({ name: name.trim(), email: email.trim(), password });
              navigate('/feed', { replace: true });
            } catch (err) {
              setError(getErrorMessage(err));
            } finally {
              setIsSubmitting(false);
            }
          }}
        >
          Create account
        </Button>

        <Text fontSize="sm" color="gray.600">
          Already have an account? <Link to="/login">Log in</Link>
        </Text>
      </Stack>
    </Box>
  );
}
