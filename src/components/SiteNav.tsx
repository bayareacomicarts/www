'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button, Container, Group, Text } from '@mantine/core';

const links = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/applications', label: 'Artist Applications' },
  { href: '/register', label: 'Attendee Registration' },
  { href: '/plan', label: 'Plan Your Visit' },
  { href: '/contact', label: 'Contact' },
];

export function SiteNav() {
  const pathname = usePathname();

  return (
    <Container size="lg" py="md">
      <Group justify="space-between">
        <Text fw={900} size="xl">
          website
        </Text>
        <Group gap="xs" component="nav" aria-label="Main">
          {links.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Button
                key={link.href}
                component={Link}
                href={link.href}
                variant={isActive ? 'filled' : 'subtle'}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.label}
              </Button>
            );
          })}
        </Group>
      </Group>
    </Container>
  );
}
