import { apiUrl } from '../api'

// Edit everything about your portfolio here.
export const profile = {
  name: 'Khushi Kesharwani',
  first: 'Khushi',
  role: 'Full Stack MERN Developer',
  tagline: 'Building fast, responsive web and mobile apps.',
  intro: 'I design and build clean React interfaces and the Node.js APIs behind them. Right now I ship cross-platform apps with React Native.',
  email: 'khushikeshari1508@gmail.com',
  phone: '8303408350',
  location: 'Lucknow, India',
  linkedin: 'https://www.linkedin.com/in/khushikesharwani-517238359',
  github: 'https://github.com/', // TODO: put your GitHub profile URL here
  resume: '/Khushi_Kesharwani_Resume.pdf',
  photo: '/profile.jpg', // optional: drop a photo in /public named profile.jpg
}

export const badges = ['React', 'Node.js', 'MongoDB', 'JavaScript', 'Git / GitHub']

export const about = {
  text: [
    'I am a developer from Lucknow who enjoys turning ideas into products people can use. I started with HTML, CSS and JavaScript, then moved into the MERN stack and mobile development with React Native.',
    'I learn quickly, debug patiently, and care about details like validation, mobile responsiveness and cross-browser behaviour. I am looking for a team where I can keep growing and ship real features.',
  ],
  stats: [
    { value: 4, suffix: '+', label: 'Projects' },
    { value: 12, suffix: '+', label: 'Technologies' },
    { value: 1, suffix: '+ yr', label: 'Experience' },
  ],
}

export const skills = [
  { title: 'Frontend', items: [['React', 88], ['JavaScript', 85], ['HTML5', 92], ['CSS3', 88]] },
  { title: 'Backend', items: [['Node.js', 78], ['Express.js', 78], ['REST APIs', 75]] },
  { title: 'Database', items: [['MongoDB', 76], ['Mongoose', 74]] },
  { title: 'Mobile', items: [['React Native', 74], ['Android / iOS UI', 70]] },
  { title: 'Tools', items: [['Git', 82], ['GitHub', 82], ['VS Code', 90], ['Postman', 80]] },
]

// Only the Payroll project comes from your resume. Replace the others with your real work.
export const projects = [
  {
    title: 'Payroll Management System',
    featured: true,
    kind: 'dashboard',
    description: 'A MERN stack application for employee management and payroll processing. I built the React interface with reusable components, form validation, and a mobile-friendly layout, and connected it to Node.js and Express APIs.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Bootstrap'],
    github: 'https://github.com/', live: '#',
  },
  {
    title: 'MERN Job Portal',
    kind: 'list',
    description: 'Job listings, search and applications with a MERN backend.',
    tech: ['React', 'Express', 'MongoDB'],
    github: 'https://github.com/', live: '#',
  },
  {
    title: 'E-commerce Website',
    kind: 'shop',
    description: 'Product catalogue, cart and checkout flow with a clean storefront UI.',
    tech: ['React', 'Node.js', 'MongoDB'],
    github: 'https://github.com/', live: '#',
  },
  {
    title: 'JavaScript Projects',
    kind: 'code',
    description: 'A collection of small apps that sharpened my JavaScript and DOM skills.',
    tech: ['JavaScript', 'HTML5', 'CSS3'],
    github: 'https://github.com/', live: '#',
  },
]

export const timeline = [
  { when: 'Aug 2025 – Present', title: 'Trainee Software Engineer', place: 'Jamtech Technologies Pvt. Ltd., Lucknow', type: 'work',
    text: 'Building cross-platform apps and reusable UI components for Android and iOS with React Native. Debugging, testing and teamwork through Git/GitHub.' },
  { when: 'Dec 2025 – Jun 2026', title: 'Internship', place: 'Digital navik Pvt. Ltd., Lucknow', type: 'work',
    text: 'Built full-stack web applications with the MERN stack, created responsive React.js components and integrated APIs.' },
  { when: 'Jun – Aug 2025', title: 'Summer Training', place: 'Digital navik Pvt. Ltd., Lucknow', type: 'work',
    text: 'Designed the frontend of a MERN application and connected it with Node.js and Express APIs alongside backend developers.' },
  { when: '2024 – 2026', title: 'Master of Computer Applications', place: 'University of Lucknow', type: 'edu',
    text: 'Postgraduate study in computer applications, alongside hands-on MERN projects and internships.' },
  { when: '2021 – 2024', title: 'B.Sc. Maths and Physics', place: 'Amar Shaheed Kanchan Singh Autonomous P.G. College', type: 'edu',
    text: 'A strong foundation in logic and problem solving.' },
]

export const certifications = [
  'Coding and Programming, Samsung Innovation Campus',
  'Python Workshop, AI and techies',
  'Data Science and Machine Learning Workshop, Shree Balaji Infotech',
  'Deloitte Internship in Coding Development',
  'Ethical Hacking and Penetration Testing Internship, Cyber Gyan',
]

export const services = [
  { title: 'Full Stack Web Development', text: 'End-to-end apps with React, Node.js, Express and MongoDB.', icon: 'layers' },
  { title: 'React Development', text: 'Fast, reusable component-driven interfaces with clean state handling.', icon: 'react' },
  { title: 'Backend and API Development', text: 'REST APIs, data models and validation that frontends can rely on.', icon: 'server' },
  { title: 'Responsive Websites', text: 'Layouts that look right on phones, tablets and desktops.', icon: 'device' },
]

// Starter content. It is used until the backend answers, and as a fallback if the backend is down.
// Real content lives in MongoDB and is edited from the /admin panel.
const live = { profile, badges, about, skills, projects, timeline, certifications, services }

// Loads the saved content from the API into the objects above. Resolves true if something was loaded.
// The timeout is long on purpose: free hosting can take ~1 minute to wake up.
export async function loadContent(timeoutMs = 60000) {
  const ctrl = new AbortController()
  const t = setTimeout(() => ctrl.abort(), timeoutMs)
  try {
    const r = await fetch(apiUrl('/api/content'), { signal: ctrl.signal })
    if (!r.ok || !(r.headers.get('content-type') || '').includes('json')) return false
    const d = await r.json()
    let changed = false
    for (const [k, v] of Object.entries(d || {})) {
      if (!(k in live) || v == null) continue
      if (Array.isArray(live[k])) live[k].splice(0, live[k].length, ...v)
      else Object.assign(live[k], v)
      changed = true
    }
    return changed
  } catch {
    return false // keep starter content
  } finally {
    clearTimeout(t)
  }
}
