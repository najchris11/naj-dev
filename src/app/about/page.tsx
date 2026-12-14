import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Christian Coulibaly, Software Engineer (Mobile Development) at JPMorgan Chase. Experience, education, skills and current projects.',
};

const experience = [
  {
    role: 'Software Engineer, Mobile Development',
    org: 'JPMorgan Chase',
    dates: 'July 2026 - Present',
  },
  {
    role: 'Software Engineering Intern, Mobile Development',
    org: 'JPMorgan Chase',
    dates: 'June 2025 - May 2026',
  },
  {
    role: 'Software Engineering Intern, Full Stack Web Development',
    org: 'JPMorgan Chase',
    dates: 'June 2024 - May 2025',
  },
  {
    role: 'Web Content Editor',
    org: 'OSU Wexner Medical Center',
    dates: 'May 2023 - Aug 2024',
  },
  {
    role: 'B.S., Computer Science and Engineering',
    org: 'The Ohio State University',
    dates: 'Graduated May 2026',
  },
  {
    role: 'Recording Secretary',
    org: 'National Society of Black Engineers, OSU chapter',
    dates: 'Aug 2023 - May 2026',
  },
  {
    role: 'Active Member',
    org: 'ColorStack, OSU chapter',
    dates: 'Aug 2023 - May 2026',
  },
];

const skills = [
  {
    category: 'Languages',
    items: ['TypeScript', 'Kotlin', 'Swift', 'Python', 'C', 'Java'],
  },
  {
    category: 'Mobile',
    items: [
      'Jetpack Compose',
      'MVVM',
      'Android',
      'SwiftUI',
      'Kotlin Multiplatform',
    ],
  },
  {
    category: 'Web & Backend',
    items: ['React', 'Next.js', 'Tailwind CSS', 'shadcn/ui'],
  },
  {
    category: 'Infra & Tools',
    items: ['AWS', 'Docker', 'Unraid', 'Git', 'Webpack', 'Linux', 'Cloudflare'],
  },
  {
    category: 'Certifications',
    items: [
      'AWS Cloud Practitioner',
      'CodePath Advanced Technical Interview Prep',
      'CodePath Intro to iOS Dev',
    ],
  },
];

const AboutPage = () => {
  return (
    <div className='mx-auto max-w-5xl space-y-8 p-8'>
      {/* Top grid */}
      <div className='grid grid-cols-1 gap-8 md:grid-cols-2'>
        {/* Introduction */}
        <Card className='shadow-md'>
          <CardHeader>
            <CardTitle className='text-3xl font-bold'>
              Christian Coulibaly
            </CardTitle>
          </CardHeader>
          <CardContent className='space-y-4 text-muted-foreground'>
            <p>
              I&apos;m a software engineer on the Chase Android app at{' '}
              <strong className='text-foreground'>JPMorgan Chase</strong>,
              working in Kotlin with Jetpack Compose and MVVM. I started in
              Chase&apos;s Software Engineering Program as an intern, first on a
              web team and then on mobile.
            </p>
            <p>
              On the web team I moved an internal financial tool for 1000+
              global legal entities from JSP to React. On mobile I migrated my
              team&apos;s merchandising tiles to Jetpack Compose.
            </p>
            <p>
              I graduated from{' '}
              <strong className='text-foreground'>
                The Ohio State University
              </strong>{' '}
              in May 2026 with a B.S. in Computer Science and Engineering. At
              OSU I was Recording Secretary of the{' '}
              <strong className='text-foreground'>NSBE</strong> chapter and an
              active member of{' '}
              <strong className='text-foreground'>ColorStack</strong>. Before
              that, at{' '}
              <strong className='text-foreground'>
                OSU&apos;s Wexner Medical Center
              </strong>
              , I led the Comprehensive Cancer Center&apos;s move to a new CMS
              and rebuilt its pages to meet accessibility standards.
            </p>
            <p className='text-sm'>Fluent in French.</p>
          </CardContent>
        </Card>

        {/* Hobbies */}
        <Card className='shadow-md'>
          <CardHeader>
            <CardTitle className='text-2xl font-bold'>
              When I&apos;m Not Coding
            </CardTitle>
          </CardHeader>
          <CardContent className='space-y-4 text-muted-foreground'>
            <ul className='ml-6 list-disc space-y-2'>
              <li>
                Automating my homelab and anything related to music discovery. I
                built a tool that works with{' '}
                <strong className='text-foreground'>
                  <a
                    href='https://beets.io'
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    Beets
                  </a>
                </strong>{' '}
                and serves as a frontend for quick library filtering and
                deletion.
              </li>
              <li>
                Traveling and eating with my friends, ask me about my favorite
                spots in Columbus!
              </li>
              <li>
                Tinkering with my smart home. I&apos;d say that I&apos;m
                building on this front, but honestly I&apos;m usually just
                chasing a carrot on a stick.
              </li>
              <li>
                Building, configuring and repairing PCs and Laptops. Admittedly
                this has become hard recently, but I&apos;ll gladly help anyone
                out!
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Notable projects */}
        <Card className='shadow-md'>
          <CardHeader>
            <CardTitle className='text-2xl font-bold'>
              Notable Projects
            </CardTitle>
          </CardHeader>
          <CardContent className='space-y-3 text-muted-foreground'>
            <ul className='ml-6 list-disc space-y-2'>
              <li>
                <strong className='text-foreground'>
                  JPMC Global Hackathon 2025
                </strong>{' '}
                — 1st place out of 64 Columbus teams, for an internal mobility
                assistant that matches employees to roles using NLP and OpenAI.
              </li>
              <li>
                <strong className='text-foreground'>
                  JPMC Code for Good 2023
                </strong>{' '}
                — 1st place on the Pyramid CDC challenge, a digital literacy
                platform built in 24 hours.
              </li>
              <li>
                <strong className='text-foreground'>SnapVault</strong> —
                open-source desktop app that restores dates, GPS and overlays to
                a Snapchat Memories export.
              </li>
              <li>
                <strong className='text-foreground'>CoffeeBuddy</strong> —
                caffeine tracker with native Android and iOS apps on a shared
                Kotlin Multiplatform engine.
              </li>
              <li>
                <strong className='text-foreground'>PairUp</strong> — an
                early-stage startup, co-founded with three other OSU students,
                for finding people to go to events with.
              </li>
              <li>
                <strong className='text-foreground'>HDNCHQ Server</strong> —
                home server running media, file storage and security services in
                Docker since 2019.
              </li>
            </ul>
            <Button asChild variant='outline' className='mt-2 text-primary'>
              <Link href='/projects'>View All Projects</Link>
            </Button>
          </CardContent>
        </Card>

        {/* Goals */}
        <Card className='shadow-md'>
          <CardHeader>
            <CardTitle className='text-2xl font-bold'>Right Now</CardTitle>
          </CardHeader>
          <CardContent className='space-y-4 text-muted-foreground'>
            <p>
              Day to day I&apos;m working on the Chase Android app. On my own
              time I&apos;m building CoffeeBuddy, adding to SnapVault, and
              working with three other OSU students on PairUp.
            </p>
            <p>
              I care about data ownership, which is why SnapVault and CanvasDL
              exist: both help you keep a local copy of data that lives on
              someone else&apos;s servers.
            </p>
            <Button asChild>
              <Link href='/contact'>Get in touch</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Experience & education */}
      <Card className='shadow-md'>
        <CardHeader>
          <CardTitle className='text-2xl font-bold'>
            Experience &amp; Education
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ul className='divide-y divide-border'>
            {experience.map(({ role, org, dates }) => (
              <li
                key={`${role}-${dates}`}
                className='flex flex-col gap-1 py-3 sm:flex-row sm:items-baseline sm:justify-between'
              >
                <div>
                  <p className='font-medium'>{role}</p>
                  <p className='text-sm text-muted-foreground'>{org}</p>
                </div>
                <p className='text-sm text-muted-foreground'>{dates}</p>
              </li>
            ))}
          </ul>
          <Button asChild variant='outline' className='mt-4 text-primary'>
            <Link href='/resume'>View resume</Link>
          </Button>
        </CardContent>
      </Card>

      {/* Skills section */}
      <Card className='shadow-md'>
        <CardHeader>
          <CardTitle className='text-2xl font-bold'>
            Skills &amp; Tools
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5'>
            {skills.map(({ category, items }) => (
              <div key={category}>
                <p className='mb-2 text-sm font-semibold uppercase tracking-wider text-primary'>
                  {category}
                </p>
                <div className='flex flex-wrap gap-1.5'>
                  {items.map((item) => (
                    <span
                      key={item}
                      className='rounded-md border border-border bg-muted px-2 py-0.5 text-xs text-muted-foreground'
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AboutPage;
