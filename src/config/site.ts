import type { ImageMetadata } from 'astro';

export interface Profile {
  label: string;
  url: string;
}

/** Closed list: a typo in a note must not create a new category. */
export const CATEGORIES = ['Desarrollo con IA'] as const;

export const SITE = {
  name: 'Notas técnicas',
  tagline:
    'Lo que voy aprendiendo al construir software real: decisiones, aciertos, errores y conclusiones honestas.',
};

export const AUTHOR: {
  name: string;
  role?: string;
  bio: string;
  photo?: ImageMetadata;
  profiles: Profile[];
} = {
  name: 'Gustavo Jimenez Crespo',
  bio: 'Documento en primera persona lo que investigo, cómo lo aplico en proyectos reales y qué concluyo.',
  profiles: [],
};
