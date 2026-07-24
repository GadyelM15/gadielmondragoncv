import LogoLoop from './LogoLoop/LogoLoop';

const skillLogos = [
  { src: 'https://cdn.simpleicons.org/html5/E34F26', alt: 'HTML', title: 'HTML' },
  { src: 'https://cdn.simpleicons.org/css3/1572B6', alt: 'CSS', title: 'CSS' },
  { src: 'https://cdn.simpleicons.org/javascript/F7DF1E', alt: 'JavaScript', title: 'JavaScript' },
  { src: 'https://cdn.simpleicons.org/typescript/3178C6', alt: 'TypeScript', title: 'TypeScript' },
  { src: 'https://cdn.simpleicons.org/react/61DAFB', alt: 'React', title: 'React' },
  { src: 'https://cdn.simpleicons.org/nodedotjs/339933', alt: 'Node.js', title: 'Node.js' },
  { src: 'https://cdn.simpleicons.org/tailwindcss/06B6D4', alt: 'Tailwind CSS', title: 'Tailwind CSS' },
  { src: 'https://cdn.simpleicons.org/nextdotjs/000000', alt: 'Next.js', title: 'Next.js' },
  { src: 'https://cdn.simpleicons.org/git/F05032', alt: 'Git', title: 'Git' },
  { src: 'https://cdn.simpleicons.org/github/181717', alt: 'GitHub', title: 'GitHub' },
  { src: 'https://cdn.simpleicons.org/postgresql/4169E1', alt: 'SQL', title: 'SQL' },
  { src: 'https://cdn.simpleicons.org/swift/F05138', alt: 'Swift', title: 'Swift' },
  { src: 'https://cdn.simpleicons.org/kotlin/7F52FF', alt: 'Kotlin', title: 'Kotlin' },
  { src: 'https://cdn.simpleicons.org/flutter/02569B', alt: 'Flutter', title: 'Flutter' },
  { src: 'https://cdn.simpleicons.org/progress/5CE500', alt: 'Progress', title: 'Progress' },
];

export default function SkillsLogoLoop() {
  return (
    <LogoLoop
      logos={skillLogos}
      speed={50}
      logoHeight={45}
      gap={60}
      fadeOut={true}
      hoverSpeed={0}
      scaleOnHover={true}
      ariaLabel="Skills logos"
    />
  );
}
