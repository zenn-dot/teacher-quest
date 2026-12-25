export type AssignmentId = 'bonus' | 'typescript' | 'backend' | 'semester' | 'other'

export interface Quest {
  id: Exclude<AssignmentId, 'other'>
  number: string
  title: string
  paragraphs: string[]
  list?: { intro: string; items: string[]; outro: string }
  reward: string
  icon: 'star' | 'scroll' | 'chest' | 'trophy'
  featured?: boolean
}

export const quests: Quest[] = [
  {
    id: 'bonus', number: '01', title: 'Bonus challenge', icon: 'star',
    paragraphs: ['Complete an additional assignment selected by the teacher to earn extra points.'],
    reward: 'Additional academic points (if approved by the teacher).',
  },
  {
    id: 'typescript', number: '02', title: 'TypeScript rework', icon: 'scroll',
    paragraphs: [
      'Rewrite and resubmit previous assignments using TypeScript.',
      'Demonstrate improved understanding of the material and code quality.',
    ],
    reward: 'Grade improvement (if approved by the teacher).',
  },
  {
    id: 'backend', number: '03', title: 'Backend project', icon: 'chest',
    paragraphs: [
      "Build a practical backend project based on the teacher's requirements.",
      'The project can include API development, database integration, authentication, and CRUD functionality.',
    ],
    reward: 'Additional academic evaluation (if approved by the teacher).',
  },
  {
    id: 'semester', number: '04', title: 'Second semester project', icon: 'trophy', featured: true,
    paragraphs: ['I am willing to complete a full individual project during the second semester.'],
    list: {
      intro: 'The teacher can assign:',
      items: ['A project topic', 'Technical requirements', 'Required features', 'A deadline', 'Evaluation criteria'],
      outro: 'I will develop the project independently and demonstrate the final result.',
    },
    reward: "An opportunity to earn additional academic points based on the completed project and the teacher's evaluation.",
  },
]

export const assignments: { id: AssignmentId; label: string }[] = [
  { id: 'bonus', label: 'Bonus challenge' },
  { id: 'typescript', label: 'TypeScript rework' },
  { id: 'backend', label: 'Backend project' },
  { id: 'semester', label: 'Full second-semester individual project' },
  { id: 'other', label: 'Another assignment' },
]
