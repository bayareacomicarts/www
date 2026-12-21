'use client';

import { Text, Accordion, Anchor, Stack } from '@mantine/core';
import Link from 'next/link';

type Faq = {
  question: string;
  answer: React.ReactNode;
};

const data: Faq[] = [
  {
    question:
      'What kind of comics are these? Are there genres or fandoms I should expect?',
    answer: (
      <>
        <Text>
          Inspired by doujinshi events (such as Comiket), all participating
          artists are expected to sell at least one comic book/booklet at this
          event. These comics can be original or fan-derived (or both!) Artists
          will also be allowed to sell limited amounts of other or additional
          merchandise.
        </Text>
        <Text>
          All genres are accepted and may be potentially featured, but explicit
          material will be censored and only accessible to those of age (see
          next question in FAQ).
        </Text>
      </>
    ),
  },
  {
    question: 'Is this an 18+ Event?',
    answer: (
      <>
        <Text>This is an all ages event.</Text>
        <Text>
          Artists will be allowed to sell 18+ material, but we will require age
          verification via ID for attendees to view and/or purchase adult
          material.
        </Text>
      </>
    ),
  },
  {
    question: 'This is so cool! How can I get involved?',
    answer: (
      <>
        <Text>
          If you&rsquo;re an artist who would be interested in selling your work
          at a table, please see our{' '}
          <Anchor component={Link} href="/applications">
            Artist Application
          </Anchor>{' '}
          page.
        </Text>
        <Text>
          If you&rsquo;re interested in attending, please see our{' '}
          <Anchor component={Link} href="/register">
            Attendee Registration
          </Anchor>{' '}
          page.
        </Text>
        <Text>
          If you are interested in partnering with or sponsoring us, please
          reach out through the{' '}
          <Anchor component={Link} href="/contact">
            Contact
          </Anchor>{' '}
          page.
        </Text>
        <Text>
          We will likely open a call for volunteers in the future as well.
        </Text>
        <Text>
          Otherwise, we appreciate you spreading the word to anyone you know who
          may be interested!
        </Text>
      </>
    ),
  },
];

export function Faqs() {
  const items = data.map((item) => (
    <Accordion.Item key={item.question} value={item.question}>
      <Accordion.Control>{item.question}</Accordion.Control>
      <Accordion.Panel>
        <Stack>{item.answer}</Stack>
      </Accordion.Panel>
    </Accordion.Item>
  ));

  return (
    <Accordion
      variant="separated"
      order={3}
      styles={{ label: { fontWeight: 700 } }}
    >
      {items}
    </Accordion>
  );
}
