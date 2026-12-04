import { Center, Container, Stack, Text, Title } from '@mantine/core';
import Image from 'next/image';
import classes from './page.module.css';

export default function HomePage() {
  return (
    <main>
      <Container size="lg">
        <Center>
          <Stack className={classes.hero} gap="xl">
            <Title order={2}>
              BAY AREA COMIC ART BONANZA <br />
              (Fall 2027 San Francisco Bay Area)
            </Title>
            <Title order={1} className={classes.title}>
              Doujinshi & Indie Comic Event
            </Title>
            <Text className={classes.lead} size="xl">
              Join us for a one day event for self published comics in Silicon
              Valley&lsquo;s Bay Area! <br />
              Our site is still under construction. Check back later or follow
              our social media for updates.
            </Text>
          </Stack>
        </Center>
      </Container>
      <Container size="sm" py="xl">
        <Stack component="figure" align="center" gap="xs" m={0}>
          <Image
            src="/manjupoop.jpg"
            alt="Manju enjoying the scenery"
            width={1200}
            height={800}
            sizes="(max-width: 600px) 100vw, 560px"
            style={{
              width: '100%',
              maxWidth: 560,
              height: 'auto',
              borderRadius: 'var(--mantine-radius-lg)',
            }}
          />
          <Text component="figcaption" c="dimmed" size="sm" fs="italic">
            Manju enjoys the scenery
          </Text>
        </Stack>
      </Container>
    </main>
  );
}
