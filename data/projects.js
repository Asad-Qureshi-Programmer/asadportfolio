export const projects = [
  {
    slug: 'webl',
    title: 'WebL',
    type: 'Team project',
    tagline: 'An AI tool that turns a plain-English idea into a working React app.',
    role: 'Full stack developer',
    image: '/projects/webl.png',
    imageAlt: 'WebL Studio editor showing code on the left and a live preview of a coffee shop website on the right',
    live: 'https://webl-seven.vercel.app',
    repo: 'https://github.com/Asad-Qureshi-Programmer/Webl',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini API', 'Clerk', 'JWT'],
    caseStudy: true,
    overview:
      'WebL is a platform where someone describes the website they want, and it generates the project. The hard part was keeping the generated code and the live preview in sync, so a click on any element takes you straight to its source.',
    highlights: [
      'Turns a written description into a multi-file React project using the Gemini API.',
      'Click any element in the live preview to jump straight to its code in the editor.',
      'Secure sign-in with Clerk, and protected backend routes that check a JWT on every request.',
    ],
  },
  {
    slug: 'keepit',
    title: 'Keepit',
    type: 'Full stack project',
    tagline: 'Cloud file storage with nested folders and shareable links that outside collaborators can use.',
    image: '/projects/keepit.png',
    imageAlt: 'Keepit file storage homepage',
    live: 'https://keepitapp.vercel.app',
    repo: 'https://github.com/Asad-Qureshi-Programmer/Keepit-MERN',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs'],
    caseStudy: false,
  },
]

export const caseStudies = projects.filter((project) => project.caseStudy)

export function getCaseStudy(slug) {
  return caseStudies.find((project) => project.slug === slug)
}
