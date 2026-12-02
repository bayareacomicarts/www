import type { Metadata } from 'next';
import { LinkButton } from '@/components/LinkButton';
import { Container, Stack, Text, Title } from '@mantine/core';

export const metadata: Metadata = {
  title: 'About',
  openGraph: {
    title: 'BACC About',
    url: '/about',
    type: 'website',
    images: [
      { url: '/manjupoop.jpg', width: 1200, height: 630, alt: 'We are gaming' },
    ],
  },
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
