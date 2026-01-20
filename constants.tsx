
import React from 'react';
import { Milestone, Activity } from './types';

export const MILESTONES: Milestone[] = [
  {
    id: 'm1',
    title: 'Lifts head during tummy time',
    description: 'When lying on tummy, lifts and holds head up.',
    ageMonths: 2,
    area: 'Motor',
    whoReference: 'WHO Growth Standards - Gross Motor'
  },
  {
    id: 'm2',
    title: 'Social Smile',
    description: 'Smiles back when you smile at them.',
    ageMonths: 2,
    area: 'Social',
    whoReference: 'CDC/WHO Social-Emotional'
  },
  {
    id: 'm3',
    title: 'Cooing sounds',
    description: 'Makes soft vowel sounds like "ah" or "oh".',
    ageMonths: 2,
    area: 'Language',
    whoReference: 'WHO Communication'
  },
  {
    id: 'm4',
    title: 'Rolls over',
    description: 'Rolls from tummy to back or back to tummy.',
    ageMonths: 4,
    area: 'Motor',
    whoReference: 'WHO Developmental Milestones'
  },
  {
    id: 'm5',
    title: 'Babbles',
    description: 'Starts to put sounds together like "ba-ba" or "ma-ma".',
    ageMonths: 6,
    area: 'Language',
    whoReference: 'WHO Communication'
  },
  {
    id: 'm6',
    title: 'Sits without support',
    description: 'Can sit alone for a few seconds without leaning.',
    ageMonths: 6,
    area: 'Motor',
    whoReference: 'WHO Physical Development'
  }
];

export const ACTIVITIES: Activity[] = [
  {
    id: 'a1',
    name: 'Tummy Time Mirror Play',
    skill: 'Neck Strength',
    duration: '5-10 mins',
    ageRange: '0-4 months',
    area: 'Motor',
    steps: [
      'Place a baby-safe mirror on the floor.',
      'Lay baby on their tummy facing the mirror.',
      'Encourage them to look at their reflection.',
      'Gently talk to them to maintain interest.'
    ],
    safetyNotes: 'Always supervise tummy time. Stop if baby becomes overly fussy.'
  },
  {
    id: 'a2',
    name: 'High-Contrast Tracking',
    skill: 'Visual Focus',
    duration: '3-5 mins',
    ageRange: '0-3 months',
    area: 'Cognitive',
    steps: [
      'Use black and white cards or high-contrast toys.',
      'Hold the object about 8-10 inches from baby\'s face.',
      'Slowly move it side to side.',
      'Watch their eyes track the movement.'
    ],
    safetyNotes: 'Keep objects at a safe distance. Avoid overstimulation.'
  },
  {
    id: 'a3',
    name: 'Peek-a-Boo',
    skill: 'Object Permanence',
    duration: '5 mins',
    ageRange: '6+ months',
    area: 'Social',
    steps: [
      'Hide your face behind your hands.',
      'Wait a second or two.',
      'Reveal your face with a gentle "Peek-a-boo!"',
      'Repeat and enjoy the giggles.'
    ],
    safetyNotes: 'Maintain a gentle tone. Stop if baby seems startled.'
  }
];

export const ICON_MAP = {
  Home: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
    </svg>
  ),
  Activities: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" />
    </svg>
  ),
  Care: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
    </svg>
  ),
  Progress: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
    </svg>
  ),
  Insights: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
    </svg>
  ),
  Profile: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
  )
};
