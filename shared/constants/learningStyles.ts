// ============================================
// Shared Constants — Learning Styles
// ============================================

import { LearningStyle } from '../types/user.types';

export const LEARNING_STYLES: Record<LearningStyle, { label: string; description: string; icon: string }> = {
  visual: {
    label: 'Visual',
    description: 'Learn best through diagrams, charts, and visual aids',
    icon: 'eye',
  },
  reading: {
    label: 'Reading/Writing',
    description: 'Learn best through reading documentation and taking notes',
    icon: 'book-open',
  },
  'hands-on': {
    label: 'Hands-on',
    description: 'Learn best by building projects and practicing',
    icon: 'wrench',
  },
  video: {
    label: 'Video',
    description: 'Learn best through video lectures and tutorials',
    icon: 'play-circle',
  },
  mixed: {
    label: 'Mixed',
    description: 'Prefer a combination of different learning methods',
    icon: 'layers',
  },
};
