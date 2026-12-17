// Everything the website says lives in this file.
// To update the portfolio, edit the text here and leave the other files alone.

import autobiography from './assets/projects/autobiography.webp'
import businessCard from './assets/projects/business-card.webp'
import eventLibrary from './assets/projects/event-library.webp'
import orphic from './assets/projects/orphic.webp'
import pasalubong from './assets/projects/pasalubong.webp'
import shinethrive from './assets/projects/shinethrive.webp'
import todo from './assets/projects/todo.webp'

import laravel from './assets/certificates/laravel.webp'
import laravelSmall from './assets/certificates/laravel-small.webp'
import networkSecurity from './assets/certificates/network-security.webp'
import networkSecuritySmall from './assets/certificates/network-security-small.webp'
import nextgenph from './assets/certificates/nextgenph.webp'
import nextgenphSmall from './assets/certificates/nextgenph-small.webp'
import packets from './assets/certificates/packets.webp'
import packetsSmall from './assets/certificates/packets-small.webp'
import secureSoftware from './assets/certificates/secure-software.webp'
import secureSoftwareSmall from './assets/certificates/secure-software-small.webp'
import uiUx from './assets/certificates/ui-ux.webp'
import uiUxSmall from './assets/certificates/ui-ux-small.webp'

export const profile = {
  name: 'Honey Grace B. Latcha',
  role: 'Web designer',
  intro:
    'I design and build websites, and I’m finishing my degree in Information Technology in Bukidnon, Philippines.',
  about: [
    'I’m a fourth-year BS Information Technology student at Northern Bukidnon State College. Studying here is where I found my passion for web development, and my projects range from simple HTML pages to a team app that shows live weather.',
    'I also work with networks in Cisco Packet Tracer, hold an Electrical Installation NC II, and have worked in sales, where the job is to understand what a customer needs.',
  ],
  facts: [
    ['Age', '21'],
    ['Home', 'Sumilao, Bukidnon'],
    ['Studying', 'BS Information Technology, 4th year'],
    ['Certified in', 'Electrical Installation NC II'],
  ],
  linkedin: 'https://www.linkedin.com/in/honey-latcha-7bb91b402',
  github: 'https://github.com/HONEYGRACELATCHA',
  // Type your email between the quotes and it appears in the Contact section.
  email: '',
}

export type Area = 'front' | 'back' | 'tools' | 'network'

export const areas: Record<Area, string> = {
  front: 'Front end',
  back: 'Back end and data',
  tools: 'Design and tools',
  network: 'Networking and electrical',
}

// "short" is the label used on a petal, where space is tight.
export const skills: { name: string; short?: string; area: Area }[] = [
  { name: 'HTML', area: 'front' },
  { name: 'CSS', area: 'front' },
  { name: 'JavaScript', area: 'front' },
  { name: 'React', area: 'front' },
  { name: 'PHP', area: 'back' },
  { name: 'Java', area: 'back' },
  { name: 'MySQL', area: 'back' },
  { name: 'Supabase', area: 'back' },
  { name: 'Figma', area: 'tools' },
  { name: 'VS Code', area: 'tools' },
  { name: 'GitHub', area: 'tools' },
  { name: 'Cisco Packet Tracer', short: 'Packet Tracer', area: 'network' },
  { name: 'Electrical installation', short: 'Electrical', area: 'network' },
]

export interface Project {
  title: string
  about: string
  note: string
  image?: string
  live: string
  code?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    title: 'Vilma’s Fam Pasalubong',
    about:
      'An ERP simulation for a pasalubong business. One dashboard brings together finance, staff, inventory, sales, orders and production.',
    note: 'Team project, member. IT38C, 2025–2026',
    image: pasalubong,
    live: 'https://sites.google.com/nbsc.edu.ph/vilmasfampasalubong/home',
    featured: true,
  },
  {
    title: 'ORPHIC weather app',
    about:
      'Live weather and a six-day forecast for Manolo Fortich, with a map of evacuation sites and a typhoon preparedness guide.',
    note: 'Team project, member. 2024',
    image: orphic,
    live: 'https://or-phic.github.io/WebApp/',
    code: 'https://github.com/OR-PHIC/WebApp',
    featured: true,
  },
  {
    title: 'Event-driven programming library',
    about:
      'Six small JavaScript apps in one searchable page, including a Leaflet map, an event logger and a weather lookup.',
    note: 'IT24C, 2024',
    image: eventLibrary,
    live: 'https://honeygracelatcha.github.io/IT24C/',
    code: 'https://github.com/HONEYGRACELATCHA/IT24C',
  },
  {
    title: 'To-do list',
    about: 'Add, edit, finish and delete tasks, with an activity log that records each change.',
    note: 'IT37C, 2026',
    image: todo,
    live: 'https://honeygracelatcha.github.io/IT37C/',
    code: 'https://github.com/HONEYGRACELATCHA/IT37C',
  },
  {
    title: 'Virtual business cards',
    about: 'A set of digital business cards that flip and zoom as you explore them.',
    note: 'Team project, member. 2024',
    image: businessCard,
    live: 'https://jjjjustine.github.io/Elective-1-Virtual-Business-Card/',
    code: 'https://github.com/jjjjustine/Elective-1-Virtual-Business-Card',
  },
  {
    title: 'ShineThrive',
    about: 'A multi-page site that introduces the main parts of a computer.',
    note: 'Elective 1, 2024',
    image: shinethrive,
    live: 'https://honeygracelatcha.github.io/Elective-1/',
    code: 'https://github.com/HONEYGRACELATCHA/Elective-1',
  },
  {
    title: 'My autobiography',
    about: 'A personal website, with pages about me and the study help I offer.',
    note: 'IT24C, 2024',
    image: autobiography,
    live: 'https://honeygracelatcha.github.io/IT24C5/',
    code: 'https://github.com/HONEYGRACELATCHA/IT24C5',
  },
  {
    title: 'ShineThrive shop',
    about: 'A shop site made with Google Sites.',
    note: 'Opens after a Google sign-in',
    live: 'https://sites.google.com/nbsc.edu.ph/shinethriveshop/home',
  },
]

// "years" is optional. Leave it out and nothing is shown.
export const education: { school: string; level: string; years?: string }[] = [
  {
    school: 'Northern Bukidnon State College',
    level: 'BS Information Technology, 4th year',
    years: 'Present',
  },
  { school: 'Dalirig National High School', level: 'Secondary' },
  { school: 'Kilabong Elementary School', level: 'Primary', years: '2011–2017' },
]

// "detail" is optional: add the store name and years when you have them.
export const experience: { role: string; detail?: string }[] = [
  { role: 'Sales associate' },
  { role: 'Salesperson' },
]

export const certificates = [
  {
    title: 'NextGenPH: Youth Innovators Reimagining Public Service',
    by: 'Development Academy of the Philippines',
    date: 'November 24, 2026',
    image: nextgenph,
    small: nextgenphSmall,
  },
  {
    title: 'Secure Software Development: Programming, API Security, and Cyber Defense',
    by: 'Ethel Programming Computer Programming Services',
    date: 'November 9, 2026',
    image: secureSoftware,
    small: secureSoftwareSmall,
  },
  {
    title: 'From Packets to Predictions: Networking and Data Analytics',
    by: 'Ethel Programming Computer Programming Services',
    date: 'September 14, 2026',
    image: packets,
    small: packetsSmall,
  },
  {
    title: 'Laravel Hands-On Workshop: Build a Dynamic Web Application with PHP MySQL',
    by: 'Ethel Programming Computer Programming Services',
    date: 'September 12, 2026',
    image: laravel,
    small: laravelSmall,
  },
  {
    title: 'Network Security 101: Threats, Protection and Best Practices',
    by: 'Ethel Programming Computer Programming Services',
    date: 'September 11, 2026',
    image: networkSecurity,
    small: networkSecuritySmall,
  },
  {
    title: 'UI and UX for Web Developers',
    by: 'Ethel Programming Computer Programming Services',
    date: 'September 9, 2026',
    image: uiUx,
    small: uiUxSmall,
  },
]
