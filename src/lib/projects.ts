import { SanityProject } from '@/types/sanity'
import { urlFor } from '@/sanity/lib/image'

// Projects kept in the repo because they come with a video, which the Sanity schema has no field for.
export const LOCAL_PROJECTS: SanityProject[] = [
  {
    _id: 'taughtby',
    projectName: 'Taughtby',
    category: 'AI/LLM Full Stack Development',
    description:
      "An AI support agent for small businesses. Paste a website and it reads the pages, answers customers and shows the exact line each answer came from. When it doesn't know, it asks the owner once and keeps the answer as a rule. I designed and built all of it: the Claude agent, source checks, spending limits, handover to a person and a 3D character that speaks. The plant shop in the video is a demo, and waits are shortened.",
    image: '/assets/taughtby/cover.webp',
    video: '/assets/taughtby/demo.mp4',
    skills: ['AI Agents', 'Claude API', 'TypeScript', 'React', 'Three.js', 'Node.js', 'PostgreSQL'],
    link: 'https://taughtby.vercel.app'
  }
]

export const projectImage = (image: string, width: number) =>
  typeof image === 'string' && image.startsWith('/') ? image : urlFor(image).width(width).url()
