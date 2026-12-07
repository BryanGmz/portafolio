import type { APIRoute } from 'astro';
import { profile } from '../data/profile';
import { jobs } from '../data/experience';
import { earlier, featured } from '../data/projects';
import { certifications, education, languages, skills } from '../data/background';
import { community } from '../data/community';

/**
 * Tus datos públicos en un solo archivo (/data.json), para el generador de CV.
 * No incluye el teléfono ni las referencias: esos viven solo en el generador.
 */
export const GET: APIRoute = () => {
  const { phone: _phone, ...publicProfile } = profile;
  const body = {
    updatedAt: new Date().toISOString(),
    profile: publicProfile,
    jobs,
    projects: { featured, earlier },
    skills,
    education,
    certifications,
    languages,
    community,
  };
  return new Response(JSON.stringify(body, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
