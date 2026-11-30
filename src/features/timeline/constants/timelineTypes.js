import {Building2, GraduationCap, Laptop, Microscope, Presentation, Rocket, Trophy} from 'lucide-react';

export const TIMELINE_TYPE_LABELS = {
  personal: 'Proyectos propios',
  freelance: 'Freelance',
  internship: 'Pasantía',
  research: 'Investigación',
  work: 'Experiencia',
  education: 'Educación',
  award: 'Reconocimiento',
};

export const TIMELINE_TYPE_ICONS = {
  personal: Rocket,
  freelance: Laptop,
  internship: Building2,
  research: Microscope,
  work: Presentation,
  education: GraduationCap,
  award: Trophy,
};
