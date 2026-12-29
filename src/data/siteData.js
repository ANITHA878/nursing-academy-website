export const BRAND = {
  name: 'ADR Academy',
  tagline: 'Learn Today... Grow Tomorrow...',
  slogan: 'Learn • Prepare • Excel',
  email: 'info@adracademy.in',
  phones: [
    {
      label: 'Primary / India',
      display: '8939026538',
      href: 'tel:+918939026538',
      note: 'Call & WhatsApp Support',
    },
    {
      label: 'Secondary / Saudi',
      display: '0535323270',
      href: 'tel:0535323270',
      note: 'Direct Call Support',
    },
  ],
  whatsappNumber: '918939026538',
  whatsappDisplay: '8939026538',
  earlyBirdBanner: 'January Early Bird Membership Discount Available!',
  mapPlaceholder: {
    title: 'ADR Academy Location',
    addressNote: 'Official branch address & live Google Maps embed can be updated here.',
  },
};

export function getWhatsAppUrl(
  message = 'Hello ADR Academy, I would like to enquire about your nursing programs and guidance.'
) {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Courses', to: '/courses' },
  {
    label: 'Services',
    children: [
      {
        label: 'Saudi Prometric Coaching',
        to: '/saudi-prometric-coaching',
        desc: 'Structured exam preparation & mock tests',
      },
      {
        label: 'CPD Hours',
        to: '/cpd-hours',
        desc: 'Saudi nursing license renewal training',
      },
      {
        label: 'TNCNE Hours',
        to: '/tncne-hours',
        desc: 'Tamil Nadu council renewal guidance',
      },
    ],
  },
  { label: 'Contact', to: '/contact' },
];

export const SERVICES = [
  {
    id: 'saudi-prometric',
    slug: '/saudi-prometric-coaching',
    shortTitle: 'Saudi Prometric',
    title: 'Saudi Prometric Exam Coaching',
    badge: 'Exam Coaching',
    icon: 'Stethoscope',
    image: '/images/service-prometric.jpg',
    summary:
      'Focused preparation for nurses pursuing Saudi licensing exams through structured lessons, clinical concept reviews, and guided mock exams.',
    highlights: [
      'Professional exam preparation',
      'Practice tests and mock examinations',
      'Study materials and guidance',
    ],
    whatsappMessage:
      'Hello ADR Academy, I would like to enquire about Saudi Prometric Exam Coaching and the January Early Bird offer.',
    focusAreas: [
      {
        title: 'Fundamentals & Patient Safety',
        description:
          'Core nursing principles, infection control, medication safety, vital assessments, and ethical clinical documentation.',
      },
      {
        title: 'Medical-Surgical Nursing',
        description:
          'System-wise clinical review covering cardiovascular, respiratory, renal, endocrine, and neurological nursing care.',
      },
      {
        title: 'Maternal & Child Health Nursing',
        description:
          'Antenatal, intrapartum, postpartum care, newborn assessment, pediatric milestones, and common childhood conditions.',
      },
      {
        title: 'Critical Care & Emergency Concepts',
        description:
          'Prioritization frameworks, acute symptom recognition, fluid and electrolyte balance, and clinical judgment practice.',
      },
    ],
    deliverables: [
      'Topic-wise structured coaching sessions designed around nursing exam patterns',
      'Regular practice tests to strengthen time management and recall',
      'Full-length mock examinations simulating real exam decision-making',
      'Organized study notes, clinical quick-reference guides, and revision tips',
      'Dedicated doubt-clearing and individualized preparation guidance',
    ],
    steps: [
      {
        step: '01',
        title: 'Enquiry & Orientation',
        detail: 'Connect with our team to understand your current readiness, timeline, and study plan.',
      },
      {
        step: '02',
        title: 'Concept-Driven Classes',
        detail: 'Build clear clinical understanding through guided, nurse-friendly subject sessions.',
      },
      {
        step: '03',
        title: 'Practice & Mock Exams',
        detail: 'Sharpen clinical reasoning and exam pacing with targeted question banks and reviews.',
      },
      {
        step: '04',
        title: 'Final Revision Guidance',
        detail: 'Focus on high-priority areas and walk into your examination feeling composed and prepared.',
      },
    ],
    faqs: [
      {
        q: 'Who is the Saudi Prometric Exam Coaching suitable for?',
        a: 'It is designed for nursing graduates and working nurses preparing to appear for the Saudi nursing licensing examination who want structured guidance and focused revision.',
      },
      {
        q: 'Do you provide practice tests and study materials?',
        a: 'Yes. The coaching includes curated study materials, topic-wise practice tests, and mock examinations to help you build confidence and familiarity with clinical questions.',
      },
      {
        q: 'How can I enquire about batch schedules and fees?',
        a: 'You can reach us directly by calling 8939026538 or 0535323270, messaging us on WhatsApp, or submitting the enquiry form on our Contact page.',
      },
    ],
  },
  {
    id: 'cpd-hours',
    slug: '/cpd-hours',
    shortTitle: 'CPD Hours',
    title: 'CPD Hours',
    badge: 'Saudi License Renewal',
    icon: 'GraduationCap',
    image: '/images/service-cpd.jpg',
    summary:
      'Continuing Professional Development (CPD) training and structured guidance tailored for nursing professionals working toward Saudi license renewal.',
    highlights: [
      'CPD training for Saudi License Renewal',
      'Professional development support',
      'Clear renewal step guidance',
    ],
    whatsappMessage:
      'Hello ADR Academy, I would like to enquire about CPD Hours for Saudi License Renewal.',
    focusAreas: [
      {
        title: 'License Renewal Readiness',
        description:
          'Understand how continuing professional development fits smoothly into your Saudi nursing license renewal timeline.',
      },
      {
        title: 'Evidence-Informed Nursing Practice',
        description:
          'Strengthen everyday bedside judgment, patient communication, and contemporary clinical safety practices.',
      },
      {
        title: 'Flexible Learning Structure',
        description:
          'Support tailored with working nurses in mind so you can balance hospital shifts alongside your professional growth.',
      },
      {
        title: 'Ongoing Academic Support',
        description:
          'Approachable guidance whenever you have questions about coursework, learning milestones, or next steps.',
      },
    ],
    deliverables: [
      'Structured CPD training focused on practical nursing development',
      'Guidance aligned with Saudi license renewal preparation needs',
      'Supportive scheduling awareness for busy healthcare professionals',
      'Clear communication from enquiry through learning completion',
    ],
    steps: [
      {
        step: '01',
        title: 'Share Your Renewal Goal',
        detail: 'Reach out on WhatsApp or call us to discuss your nursing license renewal timeline.',
      },
      {
        step: '02',
        title: 'Select Your Support Path',
        detail: 'Receive clear information on available CPD learning options and how they align with your schedule.',
      },
      {
        step: '03',
        title: 'Engage in CPD Training',
        detail: 'Complete guided professional development learning designed to be clear, relevant, and practical.',
      },
      {
        step: '04',
        title: 'Continue with Confidence',
        detail: 'Stay organized and supported as you prepare your professional development requirements.',
      },
    ],
    faqs: [
      {
        q: 'Why are CPD Hours important for nurses in Saudi Arabia?',
        a: 'Continuing Professional Development helps practicing nurses keep their clinical knowledge current and fulfills ongoing professional learning expectations during license renewal.',
      },
      {
        q: 'Can working shift nurses join the CPD support program?',
        a: 'Yes. ADR Academy follows a flexible, student-friendly approach designed to accommodate practicing nurses managing clinical shifts.',
      },
      {
        q: 'How do I confirm the right CPD pathway for my situation?',
        a: 'Contact our team via WhatsApp or phone (8939026538 / 0535323270) and we will explain the available guidance clearly before you enroll.',
      },
    ],
  },
  {
    id: 'tncne-hours',
    slug: '/tncne-hours',
    shortTitle: 'TNCNE Hours',
    title: 'TNCNE Hours',
    badge: 'Tamil Nadu Renewal',
    icon: 'ClipboardCheck',
    image: '/images/service-tncne.jpg',
    summary:
      'Dedicated TNCNE Hours and step-by-step renewal guidance for nurses renewing their registration with the Tamil Nadu Nurses and Midwives Council.',
    highlights: [
      'TNCNE Hours for Tamil Nadu Nurses and Midwives Council renewal',
      'Renewal guidance and support',
      'Organized checklist assistance',
    ],
    whatsappMessage:
      'Hello ADR Academy, I would like to enquire about TNCNE Hours and renewal guidance.',
    focusAreas: [
      {
        title: 'Council Renewal Guidance',
        description:
          'Straightforward walkthrough of the renewal workflow so you avoid confusion around timelines and requirements.',
      },
      {
        title: 'Documentation Clarity',
        description:
          'Practical checklists and support to help you prepare your nursing registration documents cleanly and accurately.',
      },
      {
        title: 'Continuing Nursing Education',
        description:
          'Purposeful learning support focused on keeping your nursing practice informed, current, and confident.',
      },
      {
        title: 'Support for Overseas Nurses',
        description:
          'Clear remote communication via WhatsApp and phone for Tamil Nadu nurses currently working abroad or in India.',
      },
    ],
    deliverables: [
      'TNCNE Hours learning support tailored for renewal requirements',
      'Step-by-step guidance for Tamil Nadu Nurses and Midwives Council renewal',
      'Student-friendly communication via phone and WhatsApp',
      'Practical assistance to help keep your renewal process organized',
    ],
    steps: [
      {
        step: '01',
        title: 'Initial Renewal Check-In',
        detail: 'Tell us your renewal timeframe and current registration details during a quick enquiry.',
      },
      {
        step: '02',
        title: 'Guided Roadmap',
        detail: 'Understand the TNCNE learning steps and typical documentation you should have ready.',
      },
      {
        step: '03',
        title: 'Complete TNCNE Learning',
        detail: 'Participate with steady guidance and approachable support throughout your learning.',
      },
      {
        step: '04',
        title: 'Ready to Renew',
        detail: 'Move forward with your council renewal clearly organized and stress-free.',
      },
    ],
    faqs: [
      {
        q: 'Who needs TNCNE Hours?',
        a: 'Nurses and midwives registered under the Tamil Nadu Nurses and Midwives Council seeking continuing nursing education support for their registration renewal.',
      },
      {
        q: 'I am working outside Tamil Nadu. Can I still enquire?',
        a: 'Absolutely. You can connect with ADR Academy directly on WhatsApp (8939026538) or by phone for guidance wherever you are located.',
      },
      {
        q: 'Does ADR Academy provide renewal process guidance?',
        a: 'Yes, we provide clear guidance and practical support to help nurses stay organized throughout their TNCNE Hours and renewal preparation.',
      },
    ],
  },
];

export const WHY_CHOOSE = [
  {
    icon: 'Compass',
    title: 'Professional Guidance',
    description:
      'Clear, honest direction at every milestone—from planning your licensing exam to organizing your renewal requirements.',
  },
  {
    icon: 'BookOpenCheck',
    title: 'Expert Training',
    description:
      'Structured nursing education rooted in real clinical reasoning, focused study materials, and purposeful practice.',
  },
  {
    icon: 'Briefcase',
    title: 'Career-Focused Learning',
    description:
      'Programs purposefully shaped around the exams and license renewals that move nursing careers forward.',
  },
  {
    icon: 'Clock',
    title: 'Flexible Learning Support',
    description:
      'Thoughtful, practical support that respects the demanding schedules of working nurses and busy graduates.',
  },
  {
    icon: 'HeartHandshake',
    title: 'Student-Friendly Approach',
    description:
      'An encouraging, approachable academy environment where questions are welcomed and every learner feels supported.',
  },
];

export const ABOUT_VALUES = [
  {
    title: 'Integrity in Education',
    description:
      'We communicate clearly and set realistic expectations, focusing strictly on genuine preparation and dependable guidance.',
  },
  {
    title: 'Respect for Nursing Professionals',
    description:
      'Nurses carry tremendous responsibility every day. Our teaching style honors your time, experience, and career goals.',
  },
  {
    title: 'Structured Clarity',
    description:
      'Complex licensing pathways and renewal requirements become manageable when broken down into clear, actionable steps.',
  },
  {
    title: 'Continuous Growth',
    description:
      'Guided by our motto “Learn Today... Grow Tomorrow...”, we champion lifelong learning throughout a nursing career.',
  },
];
