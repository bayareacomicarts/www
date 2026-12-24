import { ActionIcon, Container, Group } from '@mantine/core';
import {
  IconBrandBluesky,
  IconBrandInstagram,
  IconBrandX,
} from '@tabler/icons-react';

const links = [
  { href: 'https://x.com/BACAbonanza', label: 'X', icon: IconBrandX },
  {
    href: 'https://bsky.app/profile/bacabonanza.bsky.social',
    label: 'Bluesky',
    icon: IconBrandBluesky,
  },
  {
    href: 'https://www.instagram.com/bacabonanza/',
    label: 'Instagram',
    icon: IconBrandInstagram,
  },
];

export function SiteFooter() {
  return (
    <Container component="footer" size="lg" py="md">
      <Group gap="xs" component="nav" aria-label="Socials" justify="center">
        {links.map((link) => {
          return (
            <ActionIcon
              key={link.href}
              component="a"
              href={link.href}
              aria-label={link.label}
              size="xl"
            >
              <link.icon size={44} />
            </ActionIcon>
          );
        })}
      </Group>
    </Container>
  );
}
