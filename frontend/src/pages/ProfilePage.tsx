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
  Textarea
} from '@chakra-ui/react';
import { useEffect, useState } from 'react';

import { useAuth } from '@/context/AuthContext';
import { getErrorMessage } from '@/lib/errors';

export function ProfilePage() {
  const auth = useAuth();

  const [name, setName] = useState(auth.user?.name ?? '');
  const [bio, setBio] = useState(auth.user?.bio ?? '');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    setName(auth.user?.name ?? '');
    setBio(auth.user?.bio ?? '');
  }, [auth.user?.bio, auth.user?.name]);

  return (
    <Box bg="white" borderWidth="1px" borderRadius="md" p={6}>
      <Stack spacing={4}>
        <Heading size="md">Edit profile</Heading>

        {error && (
          <Alert status="error">
            <AlertIcon />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert status="success">
            <AlertIcon />
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}

        <FormControl>
          <FormLabel>Name</FormLabel>
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </FormControl>

        <FormControl>
          <FormLabel>Bio</FormLabel>
          <Textarea value={bio} onChange={(e) => setBio(e.target.value)} rows={4} />
        </FormControl>

        <Button
          colorScheme="blue"
          isLoading={isSubmitting}
          onClick={async () => {
            setError(null);
            setSuccess(null);
            setIsSubmitting(true);
            try {
              await auth.updateProfile({ name: name.trim(), bio: bio.trim() });
              setSuccess('Profile updated');
            } catch (err) {
              setError(getErrorMessage(err));
            } finally {
              setIsSubmitting(false);
            }
          }}
        >
          Save
        </Button>
      </Stack>
    </Box>
  );
}
