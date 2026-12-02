import type { Metadata } from 'next';
import { LinkButton } from '@/components/LinkButton';
import { Container, Stack, Text, Title } from '@mantine/core';

export const metadata: Metadata = {
  title: 'About',
};

export default function AboutPage() {
  return (
    <main>
      <Container size="sm" py="xl">
        <Stack gap="md">
          <Title order={1}>About</Title>
          <Text c="dimmed">This is a second page.</Text>
          <LinkButton href="/" w="fit-content">
            Back home
          </LinkButton>
        </Stack>
      </Container>
    </main>
  );
}
