import { List, ListIcon, ListItem, Text } from '@chakra-ui/react';
import { CheckCircleIcon, WarningIcon } from '@chakra-ui/icons';

import { getPasswordRules } from '@/lib/validation';

export function PasswordRules({ password }: { password: string }) {
  const rules = getPasswordRules(password);

  const Item = ({ ok, children }: { ok: boolean; children: React.ReactNode }) => (
    <ListItem>
      <ListIcon as={ok ? CheckCircleIcon : WarningIcon} color={ok ? 'green.500' : 'gray.400'} />
      <Text as="span" color={ok ? 'green.700' : 'gray.600'}>
        {children}
      </Text>
    </ListItem>
  );

  return (
    <List spacing={1} fontSize="sm">
      <Item ok={rules.minLength}>At least 8 characters</Item>
      <Item ok={rules.hasLetter}>Contains a letter</Item>
      <Item ok={rules.hasNumber}>Contains a number</Item>
    </List>
  );
}
