/**
 * Portfolio Configuration
 * -----------------------
 * Personalized for Dhruv Sharma — UI & UX Designer.
 * Edit contact handles or swap in your own portrait at /public/images/portrait.jpg anytime.
 */
export const PORTFOLIO_DATA = {
  person: {
    name: 'Dhruv Sharma',
    role: 'UI & UX Designer',
    location: 'India',
    timeZone: 'Asia/Kolkata',
    email: 'dhruvsharma85525@gmail.com',
    phone: '7827218071',
    portrait: '/images/portrait.jpg',
    availability: 'Available for UI/UX design & product projects',
  },

  about: {
    heading: 'About',
    bio: `I'm Dhruv Sharma – a UI & UX Designer who believes the best digital products live at the intersection of clarity and craft. With a BCA graduation foundation and strong problem-solving roots, I specialize in product experiences that feel considered from every angle, the layout, the type, the small details most people scroll past without noticing. Consistency matters to me, not as a rule, but because it's what makes a product feel trustworthy. Alongside my design practice, I'm building and shipping real web experiences like Aryan Pandit and MyOath – driven by curiosity and user-centered craft.`,
    highlights: [
      { label: 'Role', value: 'UI & UX Designer' },
      { label: 'Education', value: 'BCA Graduate • 12th CBSE • 10th ICSE' },
      { label: 'Approach', value: 'Clarity-first, responsive systems & detail-driven craft' },
    ],
  },

  tools: [
    { id: 'figma', name: 'Figma', subtitle: 'UI & UX Design' },
    { id: 'framer', name: 'Framer', subtitle: 'Interactive Web' },
    { id: 'claude', name: 'Claude', subtitle: 'UX Ideation & Copy' },
    { id: 'lovable', name: 'Lovable', subtitle: 'Rapid Prototyping' },
    { id: 'cursor', name: 'Cursor', subtitle: 'Design Engineering' },
  ],

  portfolio: {
    headline: 'Dive into a few projects that represent my most fulfilling design experiences',
    projects: [
      {
        id: 'aryan-pandit',
        title: 'Aryan Pandit',
        category: 'Web & UX/UI Design',
        year: '2025',
        role: 'UI & UX Designer',
        liveUrl: 'https://www.aryanpandit.live/',
        backdrop: '/images/aryan-pandit.jpg',
        mockupType: 'screenshot',
        brandLogo: 'Aryan Pandit',
        brandBadge: 'Live Platform',
        brandTitle: '12-Week Performance & Fitness Programs',
        brandTagline: 'Personal platform and structured workout & nutrition guides for Ironman triathlete Aryan Pandit.',
        brandCta: 'Explore Programs',
        summary:
          'Designed the personal brand website and 12-week fitness program experience for Ironman triathlete, TEDx speaker, and growth leader Aryan Pandit—structuring storytelling, social proof, and program conversion into a clean editorial flow.',
        outcomes: [
          'Crafted clear information hierarchy uniting athlete story, credentials, and 12-week workout plans',
          'Designed friction-free program selection for fat loss, body recomposition, and lean muscle goals',
          'Built responsive desktop and mobile layouts focused on readability and high-contrast visual impact',
        ],
        stack: ['Figma', 'UI/UX Design', 'Responsive Web'],
      },
      {
        id: 'myoath',
        title: 'MyOath',
        category: 'Product & App Design',
        year: '2025',
        role: 'UI & UX Designer',
        liveUrl: 'https://www.myoath.live/',
        backdrop: '/images/myoath.jpg',
        mockupType: 'screenshot',
        brandMark: 'O',
        brandTitle: 'MyOath',
        brandTagline: 'Commitment contracts for goals, habits & daily discipline',
        summary:
          'Designed the behavioral commitment contract experience for MyOath—making goal staking, escrow clarity, and proof-of-completion verification intuitive and trustworthy.',
        outcomes: [
          'Simplified multi-step commitment contract creation into a calm, high-trust onboarding flow',
          'Designed clear escrow status, verification milestones, and payout feedback states',
          'Balanced bold motivational typography with transparent behavioral-economics explanations',
        ],
        stack: ['Figma', 'UX Flows', 'Product UI'],
      },
    ],
  },

  contact: {
    heading: 'Contact',
    intro: 'Looking for a UI & UX Designer for your web app, product redesign, or design system? Let’s connect.',
    links: [
      { label: 'Phone', handle: '7827218071', href: 'tel:7827218071' },
      { label: 'Instagram', handle: '@dhruvsharma160', href: 'https://www.instagram.com/dhruvsharma160/' },
      { label: 'Email', handle: 'dhruvsharma85525@gmail.com', href: 'mailto:dhruvsharma85525@gmail.com' },
      { label: 'Aryan Pandit (Live)', handle: 'aryanpandit.live', href: 'https://www.aryanpandit.live/' },
      { label: 'MyOath (Live)', handle: 'myoath.live', href: 'https://www.myoath.live/' },
    ],
  },

  resume: {
    heading: 'Resume',
    summary:
      'UI & UX Designer with a BCA graduation background, focused on clean visual hierarchy, user-centered flows, and shipped web products.',
    education: [
      {
        period: 'Graduation',
        degree: 'BCA (Bachelor of Computer Applications)',
        board: 'Undergraduate Degree',
        details: 'Built a strong technical foundation in computer applications, web technologies, and structured problem solving alongside UI/UX design.',
      },
      {
        period: 'Class 12th',
        degree: 'Senior Secondary (12th)',
        board: 'CBSE Board',
        details: 'Completed higher secondary education under the Central Board of Secondary Education (CBSE).',
      },
      {
        period: 'Class 10th',
        degree: 'Secondary (10th)',
        board: 'ICSE Board',
        details: 'Completed secondary schooling under the Council for the Indian School Certificate Examinations (ICSE).',
      },
    ],
    projects: [
      {
        period: 'Live Project',
        name: 'Aryan Pandit',
        role: 'UI & UX Designer',
        url: 'https://www.aryanpandit.live/',
        details: 'Personal portfolio and 12-week fitness & training program platform for Ironman triathlete Aryan Pandit.',
      },
      {
        period: 'Live Project',
        name: 'MyOath',
        role: 'UI & UX Designer',
        url: 'https://www.myoath.live/',
        details: 'Behavioral commitment contract platform enabling users to stake personal goals with escrow and proof verification.',
      },
    ],
    capabilities: [
      'UI & UX Design',
      'User Flows & Wireframing',
      'Design Systems',
      'Responsive Web Design',
      'Interactive Prototyping',
      'Typography & Layout Craft',
    ],
  },
};
