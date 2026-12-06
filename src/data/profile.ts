import type { Profile } from './types'

/**
 * All of the site's content lives here.
 *
 * - Add an experience: push another object into `experiences` (most recent first).
 *   The constellation grows by one star and re-links itself.
 * - Add a project: push another object into `projects`. Besides name and
 *   description, it can take course, team, status, details (extra paragraphs),
 *   highlights ("What I built" bullets) and learned; see `Project` in types.ts.
 *
 * Replace every [bracketed] placeholder with your own details.
 */
export const profile: Profile = {
  name: 'Ethan Liu',
  role: 'CS @ Cornell',
  city: 'New York, NY',
  bio: [
    "I'm an aspiring software engineer interested in AI, full-stack development, and solving hard problems",
    "Outside of that, I also love playing the trumpet and exploring new places!",
  ],
  photo: '/profile.jpeg',

  education: [
    { 
      school: 'Cornell University', 
      logo: '/logos/cornell.webp', 
      degree: 'B.S. in Computer Science', 
      start: 'Aug 2025', 
      end: 'Present',
      gpa: '4.13',
      coursework: [
        'CS 2112: Honors Object-Oriented Design and Data Structures',
        'CS 3110: Functional Programming',
        'CS 3780: Machine Learning',
        'MATH 2940: Linear Algebra',
        'CS 3410: Computer System Organization and Programming',
      ]
    },
  ],

  experiences: [
    {
      role: 'Teaching Assistant',
      company: 'Cornell Bowers CIS',
      link: 'https://www.cs.cornell.edu/courses/cs2112/2026fa/?info',
      logo: '/logos/cornell_bowers.jpeg',
      location: 'Ithaca, NY',
      start: 'Aug 2026',
      description: 'CS 2112: Honors Object-Oriented Design and Data Structures',
    },
    {
      role: 'Software Engineer Intern',
      company: 'Hyphenate AI',
      logo: '/logos/hyphenate.jpeg',
      link: 'https://hyphenate.ai/',
      location: 'New York, NY',
      start: 'Jun 2026',
      end: 'Nov 2026',
      description: 'Autonomous finance software - worked on the close module team',
    },
    {
      role: 'Junior Engineer Intern',
      company: 'Shifting Waters Leadership Institute (SWLI)',
      location: 'Remote',
      logo: '/logos/swli.jpeg',
      link: 'https://swli.org',
      start: 'May 2026',
      end: 'Jun 2026',
      description: "Redesigned the company's internal platform",
    },
  ],

  // nextUp: 'to be decided...',

  projects: [
    {
      name: 'Roll Sound, Take 3',
      team: 'Team of 3',
      status: 'Cornell Frontier AI Evals Hackathon',
      description: 'A benchmark that tests whether AI dubbing models can revise a voice take over 3 rounds of director notes while staying lip-synced to the original video',
      details: [
        'All 4 models we tested drifted 0.3s+ out of sync on 37–41 of every 54 takes, a failure that single-pass dubbing evals miss.',
      ],
      highlights: [
        'The generation pipeline for 4 voice models: ElevenLabs v3 and v4, plus the open-source IndexTTS2 and Step-Audio-EditX running on Modal GPUs',
        "Translating director notes into each model's own controls, since most of them can't take free-text direction",
        'The project website',
      ],
      tech: ['Python', 'ElevenLabs API', 'Modal', 'PyTorch', 'librosa', 'SpeechBrain'],
      links: [
        { label: 'Website', href: 'https://roll-sound-benchmark.vercel.app'},
        { label: 'Write-up', href: 'https://github.com/abhisomala/evals_hackaton/blob/main/writeup/README.md' },
        { label: 'Source', href: 'https://github.com/abhisomala/evals_hackaton' },
      ],
      image: '/projects/roll_sound_pipeline.png',
      imageAlt: 'Pipeline: an original clip goes through three rounds of literal and director notes, and every take is scored for lip-sync Lock and trait Retention, combined into one Directability Score',
    },
    {
      name: 'Preppy Plate',
      description: 'A mobile app that turns fridge photos, receipts, budgets, and calorie/protein goals into priced weekly meal-prep plans',
      highlights: [
        'Claude-drafted recipes paired with an OR-Tools CP-SAT solver that sets portions under a hard budget and nutrition targets',
        'A tool-calling Claude agent that looks up each ingredient in USDA FoodData Central, with every match verified in code',
        'Fridge and receipt photo parsing with Claude, resolving receipt barcodes to package sizes via Open Food Facts and USDA',
        'Grocery pricing from past receipts, the Kroger API and daily-refreshed BLS averages, scaled by a per-store factor',
      ],
      tech: ['React Native', 'Expo', 'Python', 'FastAPI', 'PostgreSQL', 'Redis', 'OR-Tools', 'Claude API'],
      links: [
        { label: 'Source', href: 'https://github.com/EL101/meal-prep-agent' },
      ],
      images: [
        { src: '/projects/preppy_plate_kitchen.png', alt: 'Preppy Plate: choosing how to log what is in your kitchen' },
        { src: '/projects/preppy_plate_week.png', alt: 'Preppy Plate: weekly meal plan with budget, calories and protein' },
        { src: '/projects/preppy_plate_groceries.png', alt: 'Preppy Plate: priced grocery list under a $40 budget' },
      ],
      icon: '/projects/preppy_plate_icon.png'
    },
    {
      name: 'Trumpet Trainer',
      description: 'A full-stack practice platform that generates trumpet exercises on demand by type and difficulty, then scores you as you play',
      highlights: [
        'Mic-based scoring that transcribes your playing into notes and grades accuracy, rhythm, intonation and steadiness',
        'A Web Audio practice player with lookahead scheduling for reliable playback, live tempo changes and seeking',
        'Etude generation through the Claude API, with schema-constrained output, music-theory validation and usage quotas',
      ],
      tech: ['TypeScript', 'React', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Firebase', 'Claude API'],
      links: [
        { label: 'Live', href: 'https://trumpettrainer.vercel.app/' },
        { label: 'Source', href: 'https://github.com/EL101/trumpet-trainer' },
      ],
      image: '/projects/trumpet_trainer.png',
      imageAlt: 'Trumpet trainer landing page',
      icon: '/projects/trumpet_trainer_icon.svg'
    },
    {
      name: 'Critter World',
      course: 'CS 2112',
      team: 'Team of 3',
      description: 'A live simulation of critters whose behavior is driven by programs written in a custom scripting language',
      highlights: [
        'A parser and interpreter for the 20+ construct scripting language',
        'A program-mutation engine that diversifies generated critters and doubles as a fuzzer for finding interpreter bugs',
        'A multithreaded REST server so several clients can edit the shared world at once, plus the JavaFX desktop interface',
      ],
      tech: ['Java', 'JavaFX', 'Spark', 'Gson', 'JUnit'],
      links: [
        {label: 'Demo', href: 'https://drive.google.com/file/d/1e_gTRRLz1gVjAqprA8WnM6X7f90X6SJe/view'},
        {label: 'Overview', href: 'https://github.com/EL101/critter-world-public'},
      ],
      image: '/projects/critter_world.png',
      imageAlt: 'Critter World GUI',
      icon: '/projects/critter_world_icon.svg'
    },
    {
      name: 'Doogle Gocs',
      course: 'CS 3110',
      team: 'Team of 4',
      description: 'A rich-text editor written in OCaml with a GTK interface, supporting fonts, colours, highlighting, lists, copy and paste, and saving documents to disk',
      highlights: [
        'The piece table at the core of the editor: its interface and its insert, delete and range operations, built on a finger tree with a teammate',
        'The controller layer the GUI calls into to insert, delete and restyle ranges of text',
        'The backend for numbered, lettered and dashed lists, including turning a line into a list and toggling it back',
        'Unit tests for the piece table and controller, with Bisect coverage reports',
      ],
      tech: ['OCaml', 'LablGtk3'],
      links: [
        {label: 'Demo', href: 'https://www.youtube.com/watch?v=_j3ZDms2iPw'},
        {label: 'Source', href: 'https://github.com/EL101/ocaml-text-editor'}
      ],
      image: '/projects/doogle_gocs.jpg',
      imageAlt: 'Doogle Gocs editor with a formatted numbered list',
      icon: '/projects/doogle_gocs_icon.svg'
    },
  ],

  skills: [
    {
      title: 'Languages',
      items: [
        { name: 'Python', logo: '/skills/python.svg' },
        { name: 'TypeScript', logo: '/skills/typescript.svg' },
        { name: 'JavaScript', logo: '/skills/javascript.svg' },
        { name: 'Java', logo: '/skills/java.svg' },
        { name: 'C', logo: '/skills/c.svg' },
        { name: 'C++', logo: '/skills/cplusplus.svg' },
        { name: 'SQL', logo: '/skills/sql.svg' },
        { name: 'OCaml', logo: '/skills/ocaml.svg' },
      ],
    },
    {
      title: 'Frameworks & Libraries',
      items: [
        { name: 'React', logo: '/skills/react.svg' },
        { name: 'React Native', logo: '/skills/react.svg' },
        { name: 'Expo', logo: '/skills/expo.svg' },
        { name: 'Node.js', logo: '/skills/nodejs.svg' },
        { name: 'Express', logo: '/skills/express.svg' },
        { name: 'FastAPI', logo: '/skills/fastapi.svg' },
        { name: 'Prisma', logo: '/skills/prisma.svg' },
        { name: 'JUnit', logo: '/skills/junit.svg' },
      ],
    },
    {
      title: 'Infrastructure & Tools',
      items: [
        { name: 'PostgreSQL', logo: '/skills/postgresql.svg' },
        { name: 'Redis', logo: '/skills/redis.svg' },
        { name: 'Firebase', logo: '/skills/firebase.svg' },
        { name: 'Temporal', logo: '/skills/temporal.svg' },
        { name: 'Docker', logo: '/skills/docker.svg' },
        { name: 'Linux', logo: '/skills/linux.svg' },
        { name: 'Git', logo: '/skills/git.svg' },
        { name: 'CI/CD', logo: '/skills/github.svg' },
        { name: 'Claude API', logo: '/skills/claude.svg' },
        { name: 'Claude Code', logo: '/skills/claude.svg' },
      ],
    },
  ],

  hobbies: [
    { 
      name: 'Trumpet',
      photos: [
        '/hobbies/trumpet_playing.png'
      ],
      text: [
        "I've been playing the trumpet ever since 6th grade! I continued playing in high school and now in college, where I play in the marching band (pictured here)."
      ]
    },
    { 
      name: 'Exploring',
      photos: [
        '/hobbies/yosemite_redwoods.jpeg'
      ],
      text: [
        "I love exploring new places, especially ones filled with nature. Here's a picture I took this past summer during my trip to Yosemite!"
      ]
    },
    // { 
    //   name: 'Gym',
    //   text: [
    //     "I started working out here and there during COVID by doing calisthenics at home, and first stepped foot in a commercial gym at the end of my senior year of high school. Now I regularly go and really enjoy it1"
    //   ]
    // },
  ],

  contact: {
    blurb: "If you're hiring interns, I'd love to chat!",
    email: 'eliu3152@gmail.com',
    linkedin: 'https://www.linkedin.com/in/etl-ethanliu',
    github: 'https://github.com/EL101',
  },
}
