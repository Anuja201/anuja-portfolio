
    import { Github, Linkedin } from './brand-icons'
    import { Mail } from 'lucide-react'
    import { profile } from '@/lib/portfolio-data'
    import { Reveal } from './primitives'

    const socials = [
    { href: profile.github, label: 'GitHub', icon: Github },
    { href: profile.linkedin, label: 'LinkedIn', icon: Linkedin },
    { href: `mailto:${profile.email}`, label: 'Email', icon: Mail },
    ]

    export function About() {
    return (
        <section
        id="about"
        aria-labelledby="about-heading"
        className="about-section relative overflow-hidden"
        >
        <div className="about-container">

            <Reveal>
            <div className="about-logo" aria-hidden="true">
                <svg viewBox="0 0 64 64" fill="none">
                <rect
                    x="8" y="18" width="27" height="32"
                    stroke="currentColor" strokeWidth="1.8"
                />
                <circle
                    cx="39" cy="21" r="18"
                    stroke="#a855f7" strokeWidth="1.8"
                />
                <path
                    d="M29 29 L56 43 L29 57 Z"
                    stroke="#ec4899" strokeWidth="1.8"
                />
                </svg>
            </div>
            </Reveal>

            <Reveal delay={0.05}>
            <h2 id="about-heading" className="about-name">
                About Me<span>.</span>
            </h2>
            </Reveal>

            <div className="about-grid">

            <Reveal delay={0.1}>
                <div className="about-left">
                <p className="about-label">
                    MY APPROACH TO THE WORK IS
                </p>

                <h3 className="about-philosophy">
                    Curiosity, creativity,
                    <br />
                    and continuous learning.
                </h3>
                </div>
            </Reveal>

            <Reveal delay={0.15}>
                <div className="about-right">
                <p className="about-description">
                    I'm Anuja Vijay Herwade, an Artificial Intelligence
                    and Data Science student passionate about building
                    intelligent applications and meaningful digital
                    experiences.

                    I enjoy working across AI, machine learning,
                    data science, and full-stack development,
                    transforming ideas into practical software
                    solutions. I'm always exploring new technologies,
                    improving my problem-solving skills, and learning
                    how to build better products.
                </p>

                <div className="about-socials">
                    {socials.map(({ href, label, icon: Icon }) => (
                    <a
                        key={label}
                        href={href}
                        aria-label={label}
                        title={label}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="about-social-link"
                    >
                        <Icon size={21} aria-hidden="true" />
                    </a>
                    ))}
                </div>
                </div>
            </Reveal>

            </div>
        </div>
        </section>
    )
    }
