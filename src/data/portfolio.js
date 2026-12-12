// Edit this file to personalize the portfolio. Keep unknown details as placeholders until confirmed.
export const profile = {
  name: 'Mubarik Detamo Lire',
  shortName: 'Mubarik',
  title: 'Full-Stack Web Developer · Software Engineering Student',
  positioning: 'an aspiring Software Engineer with a strong interest in full-stack development, problem-solving, building practical solutions, and continuous learning.',
  intro: 'I am a Software Engineering student passionate about building practical, user-friendly, and scalable software solutions. I enjoy solving problems, learning new technologies, and transforming ideas into functional digital products.',
  email: 'mubidet@gmail.com',
  location: 'Ambicho Gode',
  locationUrl: 'https://maps.app.goo.gl/i1Cxx9oSGNRXeRNx5',
  photo: '/profile.webp',
  photoAlt: 'Portrait of Mubarik Detamo Lire smiling, wearing a grey sweatshirt over a collared shirt',
  github: 'https://github.com/Mubi-code',
  linkedin: 'https://www.linkedin.com/in/developer-mubarik-detamo/',
};

// Skills are grouped by how I honestly use each technology today (no percentages or bars).
// `id` picks the card style and icon: 'practical', 'familiar' or 'learning'.
// Move an item between groups only when your real experience changes.
// Waiting for your confirmation before they appear on the site: React, Vite.
export const skills = [
  {
    id: 'practical',
    label: 'Practical skills',
    description: 'What I use in my projects today.',
    items: [
      { name: 'HTML', note: 'Strong practical foundation' },
      { name: 'CSS', note: 'Intermediate proficiency' },
      { name: 'Git & GitHub', note: 'Basic Git knowledge and active GitHub usage' },
      { name: 'VS Code & Vercel', note: 'Used to write and deploy my projects' },
    ],
  },
  {
    id: 'familiar',
    label: 'Basic familiarity',
    description: 'Foundations I know and am building on.',
    items: [
      { name: 'Backend development', note: 'Basic familiarity, developing practical experience' },
      { name: 'Database management', note: 'Basic familiarity with SQL and MySQL' },
      { name: 'C++ and Java', note: 'Academic programming experience' },
    ],
  },
  {
    id: 'learning',
    label: 'Currently learning',
    description: 'What I am working on next.',
    items: [
      { name: 'JavaScript', note: 'Developing through practice' },
    ],
  },
];

export const projects = [
  {
    number: '01',
    name: 'Rebuilding the Apple Homepage',
    description: 'A front-end recreation of an Apple product page, with a navigation bar and several product sections, written in HTML and CSS.',
    type: 'Front-end project',
    stack: ['HTML', 'CSS'],
    image: '/projects/apple-homepage.webp',
    imageAlt: 'Screenshot of the Rebuilding the Apple Homepage project: a black navigation bar above a MacBook Pro hero section with the headline "The best for the brightest."',
    fullImage: '/projects/apple-homepage-full.webp',
    repo: 'https://github.com/Mubi-code/Rebuilding-Apple-Home-Page',
    demo: '',
  },
  {
    number: '02',
    name: 'Good Dog Club',
    description: 'A responsive, static landing page about thoughtful dog care and adoption readiness, with custom visual design, dog photography and educational content. Includes semantic HTML, a skip link, descriptive image alternatives and reduced-motion support. Deployed on Vercel without a build step.',
    type: 'Landing page',
    stack: ['HTML5', 'CSS3', 'CSS Grid & Flexbox', 'SVG', 'Responsive design', 'Git & GitHub', 'Vercel'], // Verified by you from the repository. Not used: React, JavaScript, Bootstrap.
    image: '/projects/good-dog-club.webp',
    imageAlt: 'Screenshot of the Good Dog Club website: a hero section with the headline "A good life starts with a good dog" beside a photo of five puppies',
    fullImage: '/projects/good-dog-club-full.webp',
    repo: '', // https://github.com/Mubi-code/good-dog-club still returns 404 for visitors (private). Add it here once the repository is public.
    demo: 'https://good-dog-club.vercel.app/',
  },
];

export const journey = [
  { date: '2024 – 2028 (expected)', title: 'Software Engineering studies', place: 'Wachemo University', text: 'Studying Software Engineering in the Department of Software Engineering. Joined in 2024, with graduation expected in 2028.' },
  { date: 'Ongoing', title: 'Building practical skills', place: 'Personal learning', text: 'Building and publishing small web projects with HTML and CSS while developing JavaScript and backend skills.' },
];

// Services are split so the site only advertises what current skills support.
export const services = {
  available: [
    ['01', 'Responsive websites', 'Static, mobile-friendly websites built with HTML and CSS, like the projects shown above.'],
    ['02', 'Front-end implementation', 'Turning an existing design or reference page into clean, working HTML and CSS.'],
    ['03', 'Small website updates', 'Content changes and simple fixes for HTML and CSS websites.'],
  ],
  developing: [
    ['Backend development', 'Server-side logic and APIs for web applications.'],
    ['Database design', 'Planning clear data structures for an application.'],
    ['Full-stack web applications', 'Connecting front end, back end and data into one application.'],
  ],
};

export const navigation = [
  ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Journey', '#journey'], ['Contact', '#contact'],
];
