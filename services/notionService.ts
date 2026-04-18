import { Project, ProjectType } from '../types';

const MOCK_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Portfolio Website Redesign',
    coverImage:
      'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80',
    summary: 'A complete redesign focused on storytelling and conversion optimization.',
    tags: [ProjectType.UI_DESIGN, ProjectType.FRONTEND],
    date: '2025',
    blocks: [
      { id: 'b1', type: 'heading_1', content: 'Project Background' },
      {
        id: 'b2',
        type: 'paragraph',
        content:
          'The original site had strong visuals but weak information architecture. We rebuilt the flow to improve engagement and project discovery.',
      },
      {
        id: 'b3',
        type: 'bullet_list',
        content: 'User interviews\nJourney mapping\nUsability validation',
      },
    ],
    featured: true,
  },
  {
    id: '2',
    title: 'Design System Pilot',
    coverImage:
      'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=80',
    summary: 'A design system pilot to unify components across three internal products.',
    tags: [ProjectType.UI_DESIGN, ProjectType.UX_RESEARCH],
    date: '2024',
    blocks: [
      { id: 'b4', type: 'heading_2', content: 'Outcome' },
      {
        id: 'b5',
        type: 'paragraph',
        content: 'Reduced UI implementation drift and accelerated feature delivery.',
      },
    ],
  },
];

export async function getProjects(): Promise<Project[]> {
  return MOCK_PROJECTS;
}

export async function getProfileIcon(): Promise<{ type: 'url' | 'emoji'; value: string }> {
  return {
    type: 'url',
    value:
      'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
  };
}
