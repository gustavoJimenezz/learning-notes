import type { ImageMetadata } from 'astro';

export interface Profile {
  label: string;
  url: string;
}

/** Closed list: a typo in a note must not create a new category. */
export const CATEGORIES = ['Desarrollo con IA'] as const;

export const SITE = {
  name: 'Notas técnicas',
  tagline: 'Lo que voy aprendiendo mientras construyo software.',
};

export const AUTHOR: {
  name: string;
  role?: string;
  bio: string;
  photo?: ImageMetadata;
  profiles: Profile[];
} = {
  name: 'Gustavo Jimenez Crespo',
  bio: 'Pruebo ideas en proyectos reales y cuento qué funcionó y qué no.',
  profiles: [],
};
