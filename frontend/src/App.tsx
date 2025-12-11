import {
  Box,
  Button,
  Container,
  Flex,
  HStack,
  Heading,
  Link as ChakraLink,
  Spacer
} from '@chakra-ui/react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { RequireAuth } from './components/RequireAuth';
import { useAuth } from './context/AuthContext';
import { FeedPage } from './pages/FeedPage';
import { LoginPage } from './pages/LoginPage';
import { ProfilePage } from './pages/ProfilePage';
import { SignupPage } from './pages/SignupPage';

export function App() {
  return (
    <Box minH="100vh" bg="gray.50">
      <AppHeader />
      <Container maxW="container.md" py={6}>
        <Routes>
          <Route path="/" element={<Navigate to="/feed" replace />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route
            path="/feed"
            element={
              <RequireAuth>
                <FeedPage />
              </RequireAuth>
            }
          />
          <Route
            path="/profile"
            element={
              <RequireAuth>
                <ProfilePage />
              </RequireAuth>
            }
          />
          <Route path="*" element={<Navigate to="/feed" replace />} />
        </Routes>
      </Container>
    </Box>
  );
}

function AppHeader() {
  const auth = useAuth();
  const location = useLocation();

  return (
    <Box bg="white" borderBottomWidth="1px">
      <Container maxW="container.md" py={3}>
        <Flex align="center" gap={3}>
          <Heading size="md">
            <ChakraLink as={Link} to="/feed">
              Auth Feed
            </ChakraLink>
          </Heading>
          <Spacer />
          <HStack spacing={3}>
            {auth.user ? (
              <>
                <Button as={Link} to="/profile" variant="ghost" size="sm">
                  Profile
                </Button>
                <Button
                  size="sm"
                  onClick={() => auth.logout()}
                  variant="outline"
                >
                  Log out
                </Button>
              </>
            ) : (
              <>
                {location.pathname !== '/login' && (
                  <Button as={Link} to="/login" variant="ghost" size="sm">
                    Log in
                  </Button>
                )}
                {location.pathname !== '/signup' && (
                  <Button as={Link} to="/signup" colorScheme="blue" size="sm">
                    Sign up
                  </Button>
                )}
              </>
            )}
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
}
