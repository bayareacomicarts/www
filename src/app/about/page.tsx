import type { Metadata } from 'next';
import { LinkButton } from '@/components/LinkButton';
import { Container, Stack, Text, Title, Center } from '@mantine/core';
import { Faqs } from '@/components/Faqs';
import classes from '../page.module.css';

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
      <Container size="lg">
        <Center>
          <Stack gap="md">
            <Title order={1} className={classes.title}>
              About Us
            </Title>
            <Title order={2}>About Us</Title>
            <Text>
              Bay Area Comic Arts Bonanza (BACAbona) is a celebration of all
              things indie comics here in the San Francisco Bay Area. We are a
              small team based in the Bay Area looking to help foster doujinshi
              culture locally.
            </Text>
            <Text>
              While BACAbona primarily focuses on doujinshi culture in the Bay
              Area, comic zines and sequential art of any kind are all welcome!
              Whether it&rsquo;s original or fanwork creations, if you create
              comics and have a passion for sharing your work with others, we
              would love to see you here!
            </Text>
            <Text>
              If you&rsquo;re a fan or artist, we invite you to come celebrate
              and help foster comic arts in the area with us!
            </Text>
            <Title order={2}>FAQs</Title>
            <Faqs></Faqs>
            <LinkButton href="/" w="fit-content">
              Back home
            </LinkButton>
          </Stack>
        </Center>
      </Container>
    </main>
  );
}
