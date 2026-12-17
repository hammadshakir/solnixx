// Each course gets a card and its own page at /courses/<slug>.
export const courses = [
  {
    slug: 'web-development',
    icon: 'code',
    name: 'Web Development',
    text: 'Learn to build websites and web applications, from a first page to a finished project.',
    outcomes: [
      'Build pages that adapt to any screen',
      'Add interactivity and work with data',
      'Put a finished project online',
    ],
  },
  {
    slug: 'cyber-security',
    icon: 'shield-check',
    name: 'Cyber Security',
    text: 'Learn how systems get attacked, so you know how to protect them.',
    outcomes: [
      'Recognise common threats and weak points',
      'Secure accounts, devices and networks',
      'Test security responsibly and legally',
    ],
  },
  {
    slug: 'data-science',
    icon: 'chart-column',
    name: 'Data Science',
    text: 'Learn to turn raw data into answers that people can act on.',
    outcomes: [
      'Clean and explore real datasets',
      'Show patterns with clear charts',
      'Explain findings to non-technical people',
    ],
  },
  {
    slug: 'machine-learning',
    icon: 'brain',
    name: 'Machine Learning',
    text: 'Learn to train models that find patterns and make predictions.',
    outcomes: [
      'Prepare data for training',
      'Train and compare models',
      'Measure how well a model performs',
    ],
  },
  {
    slug: 'deep-learning',
    icon: 'cpu',
    name: 'Deep Learning',
    text: 'Learn how neural networks work and how to train your own.',
    outcomes: [
      'Understand how a network learns',
      'Train networks on images and text',
      'Find and fix poor results',
    ],
  },
];

// Promises printed on the Solnixx brochure.
export const courseBenefits = [
  { icon: 'graduation-cap', text: 'Expert instructors' },
  { icon: 'hammer', text: 'Hands-on projects' },
  { icon: 'award', text: 'Certificate provided' },
  { icon: 'compass', text: 'Dedicated support' },
];
