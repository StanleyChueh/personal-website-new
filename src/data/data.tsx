import {ArrowDownTrayIcon} from '@heroicons/react/24/outline';

import GithubIcon from '../components/Icon/GithubIcon';
import LinkedInIcon from '../components/Icon/LinkedInIcon';
import YoutubeIcon from '../components/Icon/YoutubeIcon';
import heroImage from '../images/hero-poster.jpg';
import {
  ContactSection,
  ContactType,
  FeaturedProject,
  Hero,
  HomepageMeta,
  PortfolioGroup,
  Social,
  TimelineItem,
} from './dataDef';

/**
 * Page meta data
 */
export const homePageMeta: HomepageMeta = {
  title: 'Stanley Chueh 闕楷宸 | Robotics & Embodied AI',
  description:
    'Stanley Chueh (闕楷宸) is a Robotics & Embodied AI researcher and Research Assistant at Taipei Tech’s City Science Lab, working on Vision-Language-Action models, robot learning, sim-to-real manipulation, and autonomous robotic systems.',
  image: 'https://stanleychueh.com/images/og/stanleychueh-og-default.jpg',
  ogType: 'website',
};

/**
 * Section definition
 */
export const SectionId = {
  Contact: 'contact',
  Education: 'education',
  Experience: 'experience',
  Featured: 'featured',
  Hero: 'hero',
  Portfolio: 'portfolio',
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

/**
 * Hero section
 */
export const heroData: Hero = {
  imageSrc: heroImage,
  videoSrcs: [
    // Order matters: the first clip is what every visitor sees first, and the poster image
    // (src/images/hero-poster.jpg) is its first frame so there is no visible jump when it starts.
    '/videos/hero-openarm-battery.mp4', // OpenArm battery insertion (GR00T N1.7)
    '/videos/hero-franka-drawer.mp4', // Franka opens drawer (ACT)
    '/videos/hero-franka-teleop.mp4', // Franka VR teleoperation
    '/videos/hero-openarm.mp4', // OpenArm Pringles handover
    '/videos/hero-triceratops.mp4', // Triceratops visual navigation
  ],
  name: 'Stanley Chueh 闕楷宸',
  description: (
    <div className="flex flex-col items-center gap-y-3 text-center">
      <p className="text-lg font-semibold uppercase tracking-wide text-orange-400 sm:text-xl">
        Robotics &amp; Embodied AI
      </p>
      <p className="prose-sm max-w-2xl text-stone-200 sm:prose-base lg:prose-lg">
        I build and study learning-based robotic systems — from demonstrations and simulation to real-world deployment.
      </p>
      <p className="text-xs font-medium uppercase tracking-widest text-stone-300 sm:text-sm">
        VLA · Robot Learning · Sim-to-Real · Robotic Manipulation
      </p>
      <p className="text-sm text-stone-300">
        Research Assistant,{' '}
        <a
          className="text-stone-100 underline-offset-2 hover:underline"
          href="https://www.csltaipeitech.com/"
          rel="noopener noreferrer"
          target="_blank">
          City Science Lab @ Taipei Tech
        </a>
      </p>
    </div>
  ),
  actions: [
    {
      href: `#${SectionId.Featured}`,
      text: 'View Featured Research',
      primary: true,
    },
    {
      href: '/resume/Stanley_resume.pdf?v=20261208', // bump v when the PDF changes so phones/browsers skip their cached copy
      text: 'Resume',
      primary: false,
      Icon: ArrowDownTrayIcon,
    },
  ],
};

/**
 * Featured projects section - the strongest, most complete work
 */
export const featuredProjects: FeaturedProject[] = [
  {
    slug: 'OpenArm-vla',
    url: '/projects/OpenArm-vla',
    title: 'Sim-to-Real Vision-Language-Action Models for Bimanual Manipulation',
    subtitle: 'OpenArm',
    flagship: true,
    tagline:
      'Investigating whether VLA policies trained entirely on simulation-generated demonstrations can transfer to real-world bimanual manipulation.',
    pipeline: [
      'VR teleoperation (Isaac Sim)',
      '10 source demos',
      'Isaac Lab Mimic generation',
      '~400 generated demos',
      'SmolVLA training',
      'Sim + real deployment',
    ],
    metrics: [
      {label: 'Generated demos', value: '10 → ~400'},
      {label: 'Sim success', value: '80% / 100 rollouts'},
      {label: 'Initial real-world eval', value: '40% / 10 rollouts'},
      {label: 'Control rate', value: '~30 Hz'},
    ],
    tags: ['VLA', 'SmolVLA', 'Isaac Sim', 'Isaac Lab Mimic', 'Bimanual', 'Sim-to-Real', 'GR00T N1.7', 'OpenArm'],
    youtubeId: '4DKriauQ05g',
  },
  {
    slug: 'franka-imitation-learning',
    url: '/projects/franka-imitation-learning',
    title: 'Imitation Learning on Franka Emika Panda',
    subtitle: 'Franka Emika Panda',
    tagline:
      'Built a leader-follower teleoperation, data-collection, and ACT training pipeline to teach a Franka Panda to perform manipulation tasks from human demonstrations.',
    pipeline: [
      'Leader-follower teleoperation (GELLO, Franka ROS)',
      '~100 demos / task',
      'ACT training',
      'Real-robot deployment',
    ],
    metrics: [
      {label: 'Demos', value: '~100 / task'},
      {label: 'Control rate', value: '~10 Hz'},
      {label: 'Tasks', value: 'Drawer opening, pick-and-place'},
      {label: 'Deployed on', value: 'Real Franka Emika Panda'},
    ],
    tags: ['Franka Panda', 'ACT', 'Teleoperation', 'GELLO', 'ROS', 'LeRobot'],
    youtubeId: 'zfraKg9_tjE',
  },
  {
    slug: 'triceratops-nav',
    url: '/projects/triceratops-nav',
    title: 'Visual Navigation for the Triceratops Quadruped',
    subtitle: 'Triceratops Quadruped',
    tagline:
      'Designed and integrated a visual SLAM and AprilTag localization stack for indoor autonomous navigation on a quadruped robot.',
    pipeline: ['RGB-D visual SLAM', 'AprilTag-assisted localization', 'Real-robot deployment'],
    metrics: [
      {label: 'Localization', value: 'Visual SLAM + AprilTag'},
      {label: 'Sensing', value: 'RGB-D camera'},
      {label: 'Platform', value: 'Triceratops quadruped'},
      {label: 'Deployed on', value: 'Real robot, indoor nav'},
    ],
    tags: ['Visual SLAM', 'AprilTag', 'RGB-D', 'ROS 2', 'Autonomous Navigation'],
    youtubeId: 'X7kAB2d0PGs',
  },
  {
    slug: 'usv-formation',
    url: '/projects/usv-formation',
    title: 'Vision-Only USV Fleet Formation in Rain and Darkness',
    subtitle: 'Unity Simulation',
    tagline:
      'Follower boats hold formation using only a camera and a Kalman filter, with no leader telemetry, speed sensor, or GPS. Tested in a Unity simulation.',
    pipeline: ['Auto-labeled YOLOv8 detector', 'Vision-only Kalman filter', 'Speed and steering control', 'Unity simulation'],
    metrics: [
      {label: 'Formation error, dark storm', value: '3.5 m vs 7.1 m Kalman OFF'},
      {label: 'Recovery after 2 s box loss', value: '1.2 s vs 5.0 s'},
      {label: 'Leader detection, heavy rain', value: '0% → 88%'},
      {label: 'Inputs', value: 'Camera + own commands'},
    ],
    tags: ['Vision-Only', 'YOLOv8', 'Kalman Filter', 'Formation Control', 'Unity', 'USV'],
    video: '/videos/usv-formation-card.mp4',
    poster: '/images/portfolio/usv-formation-card.jpg',
  },
];

/**
 * Portfolio section - Earlier robotics projects, grouped by theme
 */
export const portfolioGroups: PortfolioGroup[] = [
  {
    title: 'Imitation Learning & VLA Development',
    items: [
      {
        title: 'Imitation Learning (ACT) on the Koch Arm',
        description: 'Training an ACT policy on a low-cost arm from teleoperated demonstrations.',
        url: '/projects/koch-imitation-learning',
        // video: '/videos/koch_open_drawer.mp4',
        youtubeId: 'Szx_Pt8DylI',
      },
      {
        title: 'Vision-Language-Action Models (VLA) on Koch',
        description: 'Training VLA policies on teleoperated demonstration data.',
        url: '/projects/koch-vla',
        // video: '/videos/three_task_cut_4x_speed.mp4',
        youtubeId: 'cOOaiJX_r3U',
      },
    ],
  },
  {
    title: 'Autonomous Navigation System Development',
    items: [
      {
        title: 'Hybrid A* Path Planning for Robot Navigation',
        description: 'Control-systems course project on robot path planning.',
        url: '/projects/turtlebot-nav',
        youtubeId: 'WlBBGpIwAvg',
      },
      {
        title: 'Multi-Map Switching System for Robot Navigation',
        description: 'Switching between maps during autonomous TurtleBot3 navigation, triggered by AprilTag markers.',
        url: '/projects/turtlebot-multi-map-nav',
        youtubeId: 'cTmAIjYQQr8',
      },
    ],
  },
];

/**
 * Resume section -- TODO: Standardize resume contact format or offer MDX
 */
export const education: TimelineItem[] = [
  {
    date: 'Sep 2025 - Present',
    location: 'Taipei Tech',
    title: 'M.S. in Electrical Engineering',
    content: (
      <>
        <p>
          Research interests include Vision-Language-Action (VLA) models and mechanistic interpretability — studying the
          internal representations associated with successful and failed robot behaviors, and how they might be used to
          better understand or steer learned policies.
        </p>
        <p className="mt-2 text-sm font-medium">GPA: 4.0 / 4.0  · Rank: 2/131 (top 1.5%)</p>
      </>
    ),
  },
  {
    date: 'Sep 2021 - Jun 2025',
    location: 'Taipei Tech',
    title: 'B.S. in Electrical Engineering',
    content: (
      <>
        <p>Focus: image processing, data augmentation for computer vision, and robot navigation.</p>
        <p className="mt-2 text-sm font-medium">GPA: 3.72 / 4.0</p>
      </>
    ),
  },
];

export const experience: TimelineItem[] = [
  {
    date: 'Sep 2023 - Present',
    location: 'City Science Lab @ Taipei Tech',
    title: 'Research Assistant',
    content: (
      <p>
        Co-leading development of the OpenArm VLA project and contributing to robot-learning and visual-navigation
        systems at City Science Lab.
      </p>
    ),
  },
  {
    date: 'Aug 2023 - Nov 2024',
    location: 'InstAI, remote',
    title: 'Research Assistant',
    content: (
      <p>
        Helped develop an automated image recognition system, using data augmentation and model training to
        deploy custom image recognition models on edge devices.
      </p>
    ),
  },
];

/**
 * Contact section
 */

export const contact: ContactSection = {
  headerText: 'Get in touch.',
  description: (
    <>
      <p>
        Feel free to reach out via email or connect on social media — I'm always open to discussing new projects,
        collaborations, or opportunities in robotics and AI.
      </p>
      <p className="text-sm text-neutral-400">闕楷宸｜機器人學習、視覺語言動作模型與具身人工智慧研究</p>
    </>
  ),
  items: [
    {
      type: ContactType.Email,
      text: 'stanleychueh28@gmail.com',
      href: 'mailto:stanleychueh28@gmail.com',
    },
    {
      type: ContactType.Location,
      text: 'Taipei, Taiwan',
      href: 'https://www.google.ca/maps/place/Taipei,+Taiwan/@25.033022,121.565418,12z/data=!3m1!4b1!4m5!3m4!1s0x3442abfa7a9b8e75:0x1cbbdff8c490e0f!8m2!3d25.033964!4d121.564468',
    },
    {
      type: ContactType.Github,
      text: 'StanleyChueh',
      href: 'https://github.com/StanleyChueh',
    },
  ],
};

/**
 * Social items
 */
export const socialLinks: Social[] = [
  {label: 'GitHub', Icon: GithubIcon, href: 'https://github.com/StanleyChueh'},
  {label: 'YouTube', Icon: YoutubeIcon, href: 'https://www.youtube.com/@Stanley_Chueh'},
  {label: 'LinkedIn', Icon: LinkedInIcon, href: 'https://www.linkedin.com/in/stanley-chueh'},
];
