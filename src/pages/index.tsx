import {useEffect, useRef, useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import CodeBlock from '@theme/CodeBlock';
import useBaseUrl from '@docusaurus/useBaseUrl';

import styles from './index.module.css';

const GITHUB_ORG = 'https://github.com/openrosde';
const GITHUB_REPO = 'https://github.com/openrosde/openrosde';
// The DOI of the paper in Advanced Robotics (vol. 36, no. 11, 2022).
// Keep in sync with docusaurus.config.ts.
const PAPER_DOI = '10.1080/01691864.2022.2068353';
const PAPER_URL = `https://doi.org/${PAPER_DOI}`;

type Layer = {tag: string; name: string; body: ReactNode};

const LAYERS: Layer[] = [
  {
    tag: 'Layer 1',
    name: 'openrosde-base-ros1',
    body: (
      <>
        The shared toolchain: Ubuntu 20.04, ROS Noetic, Gazebo, and FlexBE, or Ubuntu 26.04 and
        ROS 2 Lyrical in <code>openrosde-base-ros2</code>.
      </>
    ),
  },
  {
    tag: 'Layer 2',
    name: '<platform>-devel',
    body: (
      <>
        The packages of one robot platform, built from its repository cloned into{' '}
        <code>extensions/</code> and selected by <code>OPENROSDE_ROBOT_PLATFORM</code>.
      </>
    ),
  },
  {
    tag: 'Layer 3',
    name: 'user-devel',
    body: (
      <>
        The user overlay, always built locally, where you add your own packages without touching
        the platform images.
      </>
    ),
  },
];

type Feature = {tag: string; title: string; body: ReactNode; to: string};

const FEATURES: Feature[] = [
  {
    tag: 'Docker',
    title: 'One Environment for Every Contributor',
    body: (
      <>
        The whole OpenRoSDE runs in Docker containers, with GPU acceleration through the Nvidia
        Container Toolkit or WSLg, so every contributor works in the exact same software
        environment.
      </>
    ),
    to: '/docs/getting-started/basic-usage',
  },
  {
    tag: 'Extensions',
    title: 'Platforms & Devices as Extensions',
    body: (
      <>
        Each robot platform and each device lives in a repository of its own, public or private,
        which OpenRoSDE finds by name once it is cloned into <code>extensions/</code>.
      </>
    ),
    to: '/docs/guides/extensions',
  },
  {
    tag: 'Overlay',
    title: 'User Overlay',
    body: (
      <>
        Add your own ROS packages, system dependencies, and environment variables on top of any
        platform, without forking OpenRoSDE.
      </>
    ),
    to: '/docs/guides/user-overlay',
  },
  {
    tag: 'ROS 2',
    title: 'ROS 1 & ROS 2 Side by Side',
    body: (
      <>
        Each platform declares the ROS it runs in its template, and the base image, the
        workspaces, the launch tool, and the checks of the CI follow from that choice.
      </>
    ),
    to: '/docs/guides/ros2',
  },
  {
    tag: 'Models',
    title: 'Robot Models over rosbridge',
    body: (
      <>
        A web or Unity client reads the robot description and fetches every mesh as a GLB through{' '}
        <code>rosbridge</code>, without bundling the meshes of the robot.
      </>
    ),
    to: '/docs/guides/robot-models',
  },
  {
    tag: 'Sessions',
    title: 'Multi-Terminal Sessions',
    body: (
      <>
        One <code>tmux</code> session gathers the panes of the platform, the extensions, the setup,
        and the core in the same standard tabs on every platform, in simulation or on the real
        robot.
      </>
    ),
    to: '/docs/guides/advanced-usage',
  },
  {
    tag: 'Dashboard',
    title: 'A Dashboard in Every Session',
    body: (
      <>
        The first tab of a session shows the setup, the container, and the state of every launch
        file on one screen, and starts or stops each of them with one key.
      </>
    ),
    to: '/docs/guides/command-line',
  },
  {
    tag: 'Command',
    title: 'One Command for People & Programs',
    body: (
      <>
        The <code>openrosde</code> command shows what is selected and what runs, starts and stops a
        launch file, and answers in JSON with stable exit codes.
      </>
    ),
    to: '/docs/guides/command-line',
  },
  {
    tag: 'AI Agents',
    title: 'An MCP Server for AI Agents',
    body: (
      <>
        An AI agent observes a robot through the Model Context Protocol, and drives a simulation
        once a person allows it, never a real robot.
      </>
    ),
    to: '/docs/guides/mcp-server',
  },
];

type Repository = {name: string; title: string; detail: string};

// Each repository has its silhouette in static/img/robots/, under its name without this prefix.
const SILHOUETTE_PREFIX = /^openrosde-(platform|device)-/;

const PLATFORMS: Repository[] = [
  {
    name: 'openrosde-platform-cobotta',
    title: 'Denso COBOTTA',
    detail: 'ROS 1 Noetic & ROS 2 Lyrical',
  },
  {name: 'openrosde-platform-fetch', title: 'Fetch Robotics Fetch', detail: 'ROS 1 Noetic'},
  {
    name: 'openrosde-platform-hsr',
    title: 'Toyota HSR (Human Support Robot)',
    detail: 'ROS 1 Noetic & ROS 2 Lyrical',
  },
  {name: 'openrosde-platform-kachaka', title: 'Preferred Robotics Kachaka', detail: 'ROS 2 Lyrical'},
  {
    name: 'openrosde-platform-reachy-mini',
    title: 'Pollen Robotics Reachy Mini',
    detail: 'ROS 2 Lyrical',
  },
  {
    name: 'openrosde-platform-sciurus17',
    title: 'RT Sciurus17',
    detail: 'ROS 1 Noetic & ROS 2 Lyrical',
  },
  {
    name: 'openrosde-platform-turtlebot3',
    title: 'Robotis TurtleBot3 (Waffle Pi)',
    detail: 'ROS 1 Noetic & ROS 2 Lyrical',
  },
  {
    name: 'openrosde-platform-ur5e',
    title: 'Universal Robots UR5e',
    detail: 'ROS 1 Noetic & ROS 2 Lyrical',
  },
];

const DEVICES: Repository[] = [
  {name: 'openrosde-device-onrobot', title: 'OnRobot RG2 & RG6 Grippers', detail: 'Gripper'},
  {name: 'openrosde-device-realsense', title: 'RealSense Cameras', detail: 'Camera'},
  {name: 'openrosde-device-spacenav', title: '3Dconnexion SpaceMouse', detail: 'Input device'},
];

const STACK = ['Docker', 'ROS Noetic', 'ROS 2 Lyrical', 'Gazebo', 'RViz', 'MoveIt', 'FlexBE', 'tmux'];

const PAPER_BIBTEX = `@article{elhafi2022sde,
  author  = {El Hafi, Lotfi and
             Garcia Ricardez, Gustavo Alfonso and
             von Drigalski, Felix and Inoue, Yuki and
             Yamamoto, Masaki and Yamamoto, Takashi},
  title   = {Software Development Environment for
             Collaborative Research Workflow in
             Robotic System Integration},
  journal = {Advanced Robotics},
  volume  = {36},
  number  = {11},
  pages   = {533--547},
  year    = {2022},
  month   = jun,
  doi     = {${PAPER_DOI}},
  url     = {${PAPER_URL}}
}`;

function GitHubIcon(): ReactNode {
  return (
    <svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true">
      <path
        fill="currentColor"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"
      />
    </svg>
  );
}

function PaperIcon(): ReactNode {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
      <path d="M9 13h6M9 17h6" />
    </svg>
  );
}

function OrgIcon(): ReactNode {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

function HeroLinks(): ReactNode {
  return (
    <div className="sibling-hero__links">
      <Link className="sibling-hero__link" href={GITHUB_REPO}>
        <GitHubIcon />
        <span>OpenRoSDE on GitHub</span>
      </Link>
      <Link className="sibling-hero__link" href={PAPER_URL}>
        <PaperIcon />
        <span>Advanced Robotics Paper</span>
      </Link>
      <Link className="sibling-hero__link" to="/docs/platforms">
        <OrgIcon />
        <span>Platforms & Devices</span>
      </Link>
    </div>
  );
}

type Video = {name: string; width: number; height: number; label: string};

// 'npm run render-videos' renders each video and its poster into static/video/.
function LoopingVideo({name, width, height, label}: Video): ReactNode {
  const ref = useRef<HTMLVideoElement>(null);
  const [isStopped, setIsStopped] = useState(false);
  const poster = useBaseUrl(`/video/${name}-poster.webp`);
  const webm = useBaseUrl(`/video/${name}.webm`);
  const mp4 = useBaseUrl(`/video/${name}.mp4`);

  // Browsers play a video by themselves only when it is muted, and React does not always write the muted attribute, so set it from script and start the video here.
  // A visitor who asked for less motion, or whose browser refuses, gets a play button instead.
  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIsStopped(true);
      return undefined;
    }
    video.muted = true;
    let check = 0;
    // Play only while the video is on the screen, so that the ones further down load once a visitor reaches them.
    const observer = new IntersectionObserver(([entry]) => {
      window.clearTimeout(check);
      if (!entry.isIntersecting) {
        video.pause();
        return;
      }
      // Leaving the screen ends a start that still loads, which is no refusal of the browser.
      video.play().catch((error: DOMException) => {
        if (error.name !== 'AbortError') setIsStopped(true);
      });
      // Some browsers accept the video, then never advance.
      check = window.setTimeout(() => {
        if (video.currentTime < 0.1) setIsStopped(true);
      }, 8000);
    });
    observer.observe(video);
    return () => {
      window.clearTimeout(check);
      observer.disconnect();
    };
  }, []);

  const play = () => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    video.play().catch(() => setIsStopped(true));
  };

  return (
    <div className={styles.videoWrap}>
      <video
        ref={ref}
        className={styles.video}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        onPlaying={() => setIsStopped(false)}
        aria-label={label}>
        <source src={mp4} type="video/mp4" />
        <source src={webm} type="video/webm" />
      </video>
      {isStopped && (
        <button type="button" className={styles.playButton} onClick={play} aria-label="Play the animation">
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        </button>
      )}
    </div>
  );
}

function Hero(): ReactNode {
  const logoUrl = useBaseUrl('/img/logo.svg');
  return (
    <header className="sibling-hero">
      <div className="container sibling-hero__inner">
        <div className="sibling-hero__text">
          <div className="sibling-hero__brand">
            <img className="sibling-hero__logo" src={logoUrl} alt="OpenRoSDE logo" width={61} height={64} />
            <div className="sibling-hero__eyebrow">
              <span className="sibling-hero__eyebrow-item">Docker</span>
              <span className="sibling-hero__eyebrow-dot" />
              <span className="sibling-hero__eyebrow-item">ROS 1 & ROS 2</span>
              <span className="sibling-hero__eyebrow-dot" />
              <span className="sibling-hero__eyebrow-item">Apache-2.0</span>
            </div>
          </div>
          <Heading as="h1" className="sibling-hero__title">
            <span className="sibling-hero__name">OpenRoSDE</span>: The Same Robotics Environment for
            Every Contributor
          </Heading>
          <p className="sibling-hero__lead">
            OpenRoSDE, read "Open Robotic SDE", is the open-source Software Development Environment
            for collaborative research in robotic system integration. It containerizes ROS, Gazebo,
            RViz, FlexBE, and the drivers of each robot with Docker, so that every contributor works
            in the exact same software environment, in simulation or on the real robot.
          </p>
          <div className="sibling-buttons">
            <Link className="button button--primary button--lg sibling-cta" to="/docs/getting-started/quick-start">
              Get Started
            </Link>
            <Link className="button button--secondary button--lg sibling-cta-secondary" to="/docs/intro">
              Documentation
            </Link>
          </div>
          <HeroLinks />
        </div>
        <div className="sibling-hero__media">
          <figure className="sibling-hero__figure">
            <div className="sibling-window">
              <div className="sibling-window__bar">
                <span />
                <span />
                <span />
                <em>openrosde.org</em>
              </div>
              <LoopingVideo
                name="introduction"
                width={1920}
                height={1200}
                label="Animation without sound: three Docker layers form one container, the same on the computers of a student, a researcher, and an engineer. One command switches from robot to robot. An arm follows the same session in simulation and as a real robot."
              />
            </div>
            <figcaption className="sibling-hero__caption">
              What OpenRoSDE does, in half a minute.{' '}
              <Link to="/docs/getting-started/quick-start">Follow the Quick Start →</Link>
            </figcaption>
          </figure>
        </div>
      </div>
    </header>
  );
}

function Why(): ReactNode {
  return (
    <section className="sibling-section">
      <div className="container">
        <div className="sibling-section__head">
          <span className="sibling-kicker">Why OpenRoSDE</span>
          <Heading as="h2">A Collaborative Research Workflow, Built on Containers</Heading>
          <p>
            OpenRoSDE is the open-source reference implementation of the Software Development
            Environment described in "Software Development Environment for Collaborative Research
            Workflow in Robotic System Integration". It stacks its Docker images in three layers, so
            that the shared toolchain, the robot platform, and the customizations of each user stay
            apart.
          </p>
        </div>
        <div className={styles.layerGrid}>
          {LAYERS.map((layer, index) => (
            <div key={layer.tag} className={styles.layerStep}>
              <div className={styles.layerCard}>
                <span className="sibling-tag">{layer.tag}</span>
                <code className={styles.layerName}>{layer.name}</code>
                <p>{layer.body}</p>
              </div>
              {index < LAYERS.length - 1 && (
                <span className={styles.layerArrow} aria-hidden="true">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
        <p className={styles.layerNote}>
          Devices and extensions cloned into <code>extensions/</code> can add their own layers
          between Layers 2 and 3.
        </p>
        <div className="sibling-center-link">
          <Link to="/docs/intro">Read the Overview →</Link>
        </div>
      </div>
    </section>
  );
}

function Features(): ReactNode {
  return (
    <section className="sibling-section sibling-section--alt">
      <div className="container">
        <div className="sibling-section__head">
          <span className="sibling-kicker">What OpenRoSDE Provides</span>
          <Heading as="h2">From the First Container to the Real Robot</Heading>
        </div>
        <figure className={styles.sessionFigure}>
          <div className="sibling-window">
            <LoopingVideo
              name="session"
              width={1920}
              height={1200}
              label="Animation without sound: one command opens the session of the UR5e on ROS 2 in simulation. The dashboard lists its launch files, and one key starts each of them. The arm appears, follows a planned path, then moves under the hand of a person, while each launch file runs in its own pane."
            />
          </div>
        </figure>
        <div className="sibling-card-grid">
          {FEATURES.map((f) => (
            <Link key={f.title} to={f.to} className="sibling-card">
              <span className="sibling-tag">{f.tag}</span>
              <Heading as="h3">{f.title}</Heading>
              <p>{f.body}</p>
              <span className="sibling-card__more">Learn more →</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function RepositoryCard({item}: {item: Repository}): ReactNode {
  const silhouetteUrl = useBaseUrl(`/img/robots/${item.name.replace(SILHOUETTE_PREFIX, '')}.svg`);
  return (
    <Link href={`${GITHUB_ORG}/${item.name}`} className={styles.repoCard}>
      <img className={styles.repoPicture} src={silhouetteUrl} alt="" width={176} height={176} loading="lazy" />
      <Heading as="h3">{item.title}</Heading>
      <span className={styles.repoDetail}>{item.detail}</span>
    </Link>
  );
}

function RepositoryGrid({items}: {items: Repository[]}): ReactNode {
  return (
    <div className={styles.repoGrid}>
      {items.map((item) => (
        <RepositoryCard key={item.name} item={item} />
      ))}
    </div>
  );
}

function Platforms(): ReactNode {
  return (
    <section className="sibling-section">
      <div className="container">
        <div className="sibling-section__head">
          <span className="sibling-kicker">Platforms & Devices</span>
          <Heading as="h2">Robot Platforms & Devices, Each in Its Own Repository</Heading>
          <p>
            The core holds no platform. Each canonical platform and each public device lives in a
            repository of its own, which OpenRoSDE finds by name once it is cloned into{' '}
            <code>extensions/</code>, and a private robot works the same way. ROS 2 is experimental: every
            robot has moved in simulation only so far, and never as a real robot.
          </p>
        </div>
        <Heading as="h3" className={styles.groupTitle}>
          Robot Platforms
        </Heading>
        <RepositoryGrid items={PLATFORMS} />
        <Heading as="h3" className={styles.groupTitle}>
          Devices
        </Heading>
        <RepositoryGrid items={DEVICES} />
        <div className="sibling-center-link">
          <Link to="/docs/platforms">See All Platforms & Devices →</Link>
        </div>
      </div>
    </section>
  );
}

function Community(): ReactNode {
  return (
    <section className="sibling-section sibling-section--alt">
      <div className="container sibling-community">
        <div className="sibling-community__card">
          <span className="sibling-kicker">Get Involved</span>
          <Heading as="h2">Bring Your Robot to OpenRoSDE</Heading>
          <p>
            OpenRoSDE is developed in the open under the Apache License 2.0 and maintained by
            Coarobo GK. The most common contribution is support for a new robot platform, which
            OpenRoSDE finds without any change to the core.
          </p>
          <div className="sibling-chips">
            {STACK.map((s) => (
              <span key={s} className="sibling-chip">
                {s}
              </span>
            ))}
          </div>
          <div className="sibling-buttons">
            <Link className="button button--primary" href={GITHUB_REPO}>
              Contribute on GitHub
            </Link>
            <Link className="button button--secondary" to="/docs/project/contributing">
              Contributing Guide
            </Link>
          </div>
        </div>
        <div className="sibling-community__card">
          <span className="sibling-kicker">Cite OpenRoSDE</span>
          <Heading as="h3">Using OpenRoSDE in Your Research?</Heading>
          <p>
            Please cite the paper that describes the Software Development Environment, published in
            Advanced Robotics with the DOI <Link href={PAPER_URL}>{PAPER_DOI}</Link>. The{' '}
            <Link to="/docs/project/citing">citing page</Link> lists the related publications.
          </p>
          <CodeBlock language="bibtex">{PAPER_BIBTEX}</CodeBlock>
        </div>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="Open-source Software Development Environment for robotic system integration"
      description="OpenRoSDE is the open-source Software Development Environment for collaborative research in robotic system integration, containerized with Docker for ROS 1 and ROS 2. Apache-2.0.">
      <Hero />
      <main>
        <Why />
        <Features />
        <Platforms />
        <Community />
      </main>
    </Layout>
  );
}
