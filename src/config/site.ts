export interface Profile {
  label: string;
  url: string;
}

/** Closed list: a typo in a note must not create a new category. */
// PLACEHOLDER: final categories pending from the author (task T5).
export const CATEGORIES = ['Desarrollo con IA'] as const;

// PLACEHOLDER: every value below is pending from the author (task T5).
export const SITE = {
  name: 'Notas técnicas',
  tagline: '[Frase de presentación pendiente]',
};

export const AUTHOR: {
  name: string;
  role: string;
  bio: string;
  profiles: Profile[];
} = {
  name: '[Nombre pendiente]',
  role: '[Rol pendiente]',
  bio: '[Presentación pendiente]',
  profiles: [],
};
