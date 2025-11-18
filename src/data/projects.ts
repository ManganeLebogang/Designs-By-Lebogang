import focalExchangeImage from 'figma:asset/bde695322e479f53e549e5e22a8d557175c89991.png';
import nunuMenuImage from 'figma:asset/3ca433f467b222b1e2a5f157d3d4fd4eb21b0a5b.png';
import birthdayPosterImage from 'figma:asset/ed4ef0544f905d1a42c9f9382fdf5c2404c0d40c.png';
import veryOwnPosterImage from 'figma:asset/8a69b53e05358e86172ab9a5c55031f0efcb8b5c.png';

export interface Project {
  id: string;
  title: string;
  category: string;
  type: string;
  description: string;
  image: string;
  tags: string[];
  timeline?: string;
  role?: string;
  platform?: string;
  overview: string;
  objective?: string;
  designGoals?: string[];
  features?: string[];
  colors?: string[];
  typography?: string;
  style?: string;
  appFlow?: {
    title: string;
    description: string;
    scenarios?: {
      title: string;
      steps: string[];
    }[];
    designPrinciples?: string[];
  };
  challenges?: string[];
  solution?: string;
  outcome?: string;
  deliverables?: string[];
  additionalImages?: string[];
}

export const projects: Project[] = [
  {
    id: 'focal-exchange',
    title: 'Vintage Lens Swap – Focal Exchange',
    category: 'Mobile App Design',
    type: 'UI/UX Design',
    description: 'A peer-to-peer marketplace connecting photography enthusiasts',
    image: focalExchangeImage,
    tags: ['UI/UX Design', 'Mobile App', 'User Research', 'Prototyping'],
    timeline: '8 weeks',
    role: 'Lead UI/UX Designer',
    platform: 'iOS & Android',
    overview: 'A peer-to-peer marketplace connecting photography enthusiasts to swap, trade, and sell vintage cameras and lenses. This platform bridges the gap between collectors and photographers seeking authentic vintage equipment.',
    objective: 'Create an intuitive platform that makes camera trading simple, trustworthy, and community-driven while preserving the charm and authenticity of vintage photography culture.',
    designGoals: [
      'Build trust through transparent user profiles and verified listings',
      'Simplify the swap/trade process with clear, intuitive workflows',
      'Foster community through forums and photography tips',
      'Create a vintage aesthetic that appeals to photography enthusiasts',
    ],
    features: [
      'Browse & Search vintage gear with advanced filters (brand, year, condition)',
      'Direct Messaging for secure negotiations between buyers and sellers',
      'Swap Proposals with counteroffer functionality',
      'Community Forums for photography enthusiasts to share tips and stories',
      'User Ratings & Reviews for trust building',
      'Wishlist and Favorites for tracking desired items',
    ],
    colors: ['#8B7355', '#D4C5B9', '#2C3E50', '#FFFFFF'],
    typography: 'Playfair Display (headings) • Inter (body)',
    style: 'Vintage-inspired with modern, clean interface',
    challenges: [
      'Building trust in a peer-to-peer marketplace',
      'Simplifying the swap/trade negotiation process',
      'Balancing vintage aesthetics with modern usability',
    ],
    solution: 'Implemented a robust verification system, intuitive swap proposal flow, and vintage-modern hybrid design that appeals to both collectors and casual photographers.',
    outcome: 'A unique platform that successfully merges the nostalgic appeal of vintage photography with modern e-commerce functionality.',
    deliverables: [
      'User Research & Personas',
      'Wireframes & User Flows',
      'High-Fidelity UI Designs',
      'Interactive Prototype',
      'Design System Documentation',
    ],
  },
  {
    id: 'yieldmax-crm',
    title: 'YieldMax CRM',
    category: 'Web Application',
    type: 'UI/UX Design',
    description: 'Strategic revenue management system for venue optimization',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=1080',
    tags: ['Web Design', 'CRM', 'Data Visualization', 'Strategy'],
    timeline: '10 weeks',
    role: 'Lead UI/UX Designer',
    platform: 'Web Application',
    overview: 'YieldMax CRM is a sophisticated revenue management system designed for Sales Directors to optimize venue utilization and maximize revenue through strategic insights and data-driven decision making.',
    objective: 'Create a strategy-first CRM that transforms complex venue and revenue data into actionable insights, enabling Sales Directors to make informed decisions quickly and confidently.',
    designGoals: [
      'Provide strategic overview while allowing detailed drill-downs',
      'Use color coding (Gold = High Yield, Navy = Blocked, Gray = Available)',
      'Enable scenario testing with interactive projections',
      'Support multiple navigation paths for different workflows',
    ],
    features: [
      'Strategic Dashboard with key metrics and pipeline overview',
      'Interactive Venue Map with real-time room status',
      'Yield Projection Graph with scenario testing',
      'Proposal Management System',
      'Client Revenue History tracking',
      'Revenue optimization recommendations',
    ],
    colors: ['#D4AF37', '#1B3A57', '#E5E5E5', '#FFFFFF'],
    typography: 'Inter (all text)',
    style: 'Professional, data-driven with strategic color coding',
    appFlow: {
      title: 'Complete Application Navigation',
      description: 'YieldMax CRM features multiple interconnected pages with contextual navigation, designed for strategic decision-making workflows.',
      scenarios: [
        {
          title: 'Strategic Revenue Analysis',
          steps: [
            'Start at Dashboard → View "Max Projected Revenue" metric',
            'Click metric → Navigate to Yield Graph',
            'Adjust price factor slider → See projection changes in real-time',
            'Click "Optimize Strategy" → Navigate to Proposals',
          ],
        },
        {
          title: 'Venue-Driven Optimization',
          steps: [
            'Start at Dashboard → Click "Venue Utilization" metric',
            'Navigate to Venue Map → See visual yield status overlay',
            'Click a gold room (high-yield potential) → Navigate to Yield Graph for that room',
            'Analyze projections → Click "Return to Venue Map"',
          ],
        },
        {
          title: 'Pipeline Management',
          steps: [
            'Start at Dashboard → View Sales Pipeline Overview',
            'Click any pipeline stage (Lead, Qualified, Proposal, Negotiation, Closed)',
            'Navigate to Proposals → Manage deals',
            'Use header navigation → Return to Dashboard',
          ],
        },
        {
          title: 'Client History Review',
          steps: [
            'Start at Dashboard → View "Client Revenue History" section',
            'Click any client card → Navigate to Proposals',
            'Use header navigation → Explore other sections',
          ],
        },
      ],
      designPrinciples: [
        'Strategy-First Architecture: Dashboard is purely strategic summaries',
        'Color-Coded Wayfinding: Gold elements indicate revenue optimization',
        'Multiple Access Points: Critical features accessible from multiple locations',
        'Contextual Navigation: Clicking elements passes context to next page',
        'Persistent Global Navigation: Header always available for quick access',
      ],
    },
    deliverables: [
      'User Research & Sales Director Personas',
      'Information Architecture',
      'Wireframes & User Flows',
      'High-Fidelity UI Designs',
      'Interactive Figma Prototype',
      'Navigation Flow Documentation',
    ],
  },
  {
    id: 'nunu-cafe-menu',
    title: "Nunu's Cafe Menu Design",
    category: 'Print Design',
    type: 'Branding & Print',
    description: 'Vibrant menu design for a modern cafe',
    image: nunuMenuImage,
    tags: ['Print Design', 'Typography', 'Food & Beverage', 'Branding'],
    timeline: '2 weeks',
    role: 'Graphic Designer',
    platform: 'Print',
    overview: "A vibrant and appetizing menu design for Nunu's Cafe, featuring kota and chips as signature dishes. The design combines playful energy with clear information hierarchy.",
    objective: 'Create an eye-catching menu that stimulates appetite while maintaining excellent readability and reflecting the cafe\'s modern, energetic brand personality.',
    designGoals: [
      'Use vibrant colors to create appetite appeal',
      'Ensure excellent readability for all menu items',
      'Reflect the cafe\'s youthful, energetic brand',
      'Organize information clearly for quick decision-making',
    ],
    colors: ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF'],
    typography: 'Custom display fonts with clean sans-serif for details',
    style: 'Bold, colorful, modern with playful energy',
    deliverables: [
      'Menu Layout Design',
      'Print-Ready Files',
      'Digital Menu Version',
      'Brand Style Guide',
    ],
  },
  {
    id: 'birthday-invitation',
    title: "Motshepi's Birthday Invitation",
    category: 'Event Design',
    type: 'Poster & Invitation',
    description: 'Cheerful birthday party invitation for a 3rd birthday celebration',
    image: birthdayPosterImage,
    tags: ['Poster Design', 'Event Marketing', 'Social Graphics'],
    timeline: '1 week',
    role: 'Graphic Designer',
    platform: 'Print & Digital',
    overview: 'A warm and inviting birthday party invitation for Motshepi\'s 3rd birthday celebration. The design features playful characters and a friendly, welcoming tone.',
    objective: 'Create an invitation that captures the joy of a child\'s birthday while clearly communicating event details in an accessible, friendly manner.',
    designGoals: [
      'Create a warm, welcoming atmosphere',
      'Use child-friendly characters and colors',
      'Ensure all event details are clearly readable',
      'Balance playfulness with information clarity',
    ],
    colors: ['#A8E6CF', '#FFB3BA', '#FFDFBA', '#E0BBE4'],
    typography: 'Playful serif for headings, clean sans-serif for details',
    style: 'Warm, playful, child-friendly with pastel palette',
    features: [
      'Custom character illustrations',
      'Clear event details (date, time, location)',
      'RSVP contact information',
      'Balanced layout with visual hierarchy',
    ],
    deliverables: [
      'Print-Ready Invitation',
      'Digital Sharing Version',
      'Social Media Formats',
    ],
  },
  {
    id: 'very-own-branding',
    title: 'Very Own - Eatery & Beverages',
    category: 'Brand Identity',
    type: 'Branding & Illustration',
    description: 'Cozy brand identity for a beverage and eatery business',
    image: veryOwnPosterImage,
    tags: ['Branding', 'Illustration', 'Logo Design', 'Print'],
    timeline: '3 weeks',
    role: 'Brand Designer & Illustrator',
    platform: 'Print & Digital',
    overview: 'A warm, handcrafted brand identity for Very Own, an eatery and beverages business. The design features a charming hot cocoa stand illustration that evokes nostalgia and comfort.',
    objective: 'Create a brand identity that communicates warmth, authenticity, and the handcrafted nature of the products while standing out in the competitive food and beverage market.',
    designGoals: [
      'Develop a unique, memorable visual identity',
      'Evoke feelings of warmth and comfort',
      'Create a handcrafted, artisanal aesthetic',
      'Design scalable branding for various applications',
    ],
    colors: ['#E8A87C', '#8B4513', '#FFF8DC', '#2C1810'],
    typography: 'Hand-drawn style typography with organic feel',
    style: 'Handcrafted, warm, nostalgic with illustrated elements',
    features: [
      'Custom illustrated brand mark (hot cocoa stand)',
      'Hand-drawn typography',
      'Warm, inviting color palette',
      'Versatile for print and digital applications',
    ],
    deliverables: [
      'Brand Identity System',
      'Logo Variations',
      'Brand Guidelines',
      'Marketing Collateral',
      'Social Media Templates',
    ],
  },
];

export function getProjectById(id: string): Project | undefined {
  return projects.find(project => project.id === id);
}
