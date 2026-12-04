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
          <Title order={1}>About Us</Title>
          <Text c="dimmed">
            Bay Area Comic Arts Bonanza (BACAbona) is a celebration of all
            things indie comics here in the San Francisco Bay Area. We are a
            small team based in the Bay Area looking to help foster doujinshi
            culture locally. While BACAbona primarily focuses on doujinshi
            culture in the Bay Area, comic zines and sequential art of any kind
            are all welcome! Whether it&lsquo;s original or fanwork creations,
            if you create comics and have a passion for sharing your work with
            others, we would love to see you here! If you&lsquo;re a fan or
            artist, we invite you to come celebrate and help foster comic arts
            in the area with us!
          </Text>
          <Title order={1}>FAQs</Title>
          <Text>
            What kind of comics are these? Are there genres or fandoms i should
            expect? Inspired by doujinshi events (such as Comiket), all
            participating artists are expected sell at least one comic
            book/booklet at this event. These comics can be original or
            fan-derived (or both!) Artists will also be allowed to sell limited
            amounts of other or additional merchandise. All genres are accepted
            and may be potentially featured, but explicit material will be
            censored and only accessible to those of age (see next question in
            FAQ). Is this an 18+ Event? This is an all ages event. Artists will
            be allowed to sell 18+ material, but we will require age
            verification via ID for attendees to view and/or purchase adult
            material. This is so cool! How can I get involved? If you're an
            artist who would be interested in selling your work at a table,
            please see our Artist Application page. If you're interested in
            attending, please see our Attendee Registration page. We will likely
            open a call for volunteers in the future as well. If you are
            interested in partnering with or sponsoring us, please reach out
            through the Contact page. Otherwise, we appreciate you spreading the
            word to anyone you know who may be interested!
          </Text>
          <LinkButton href="/" w="fit-content">
            Back home
          </LinkButton>
        </Stack>
      </Container>
    </main>
  );
}
