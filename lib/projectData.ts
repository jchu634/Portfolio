export interface ProjectImage {
  path: string;
  description?: string;
}

export interface ProjectVideo {
  path: string;
  description?: string;
}

interface ProjectTypes {
  name: string;
  type: string[];
  timeframe: string;
  technologies_and_frameworks: string[];
  github?: string;
  website?: string;
  download?: string;
  cert?: string; // Field only used for Ryzen AI Subtitles
  brief: string;
  description: string;
  images?: ProjectImage[];
  images_light?: ProjectImage[];
  images_dark?: ProjectImage[];
  videos?: ProjectVideo[];
}

export const projects: ProjectTypes[] = [
  {
    name: "Ounce-bt",
    type: ["Application"],
    timeframe: "2026-Ongoing",
    technologies_and_frameworks: [
      "Python",
      "Typescript",
      "Vite",
      "Bumble",
      "pywebview",
    ],
    github: "https://github.com/jchu634/ounce-bt",
    download: "https://github.com/jchu634/ounce-bt/releases/latest",
    brief: "Cross-platform Switch bluetooth controller emulator.",
    description: `Ounce-bt uses the Bumble bluetooth framework to emulate a Nintendo Switch controller to create a remote "local" gaming solution.
    `,
    images: [
      {
        path: "/projects/ouncebt/Homepage-0.3.webp",
        description: "Homepage v0.3",
      },
      {
        path: "/projects/ouncebt/MacroEditor.webp",
        description: "Macro Editor",
      },
      {
        path: "/projects/ouncebt/Appearance-0.3.webp",
        description: "Appearence Editor v0.3",
      },
      {
        path: "/projects/ouncebt/PresetEditor-0.3.webp",
        description: "Preset Editor v0.3",
      },
      {
        path: "/projects/ouncebt/CompactHomepage-0.3.webp",
        description: "Compact Homepage v0.3",
      },
      {
        path: "/projects/ouncebt/Homepage-0.2.webp",
        description: "Homepage v0.2",
      },
      {
        path: "/projects/ouncebt/AppearanceEditor-0.2.webp",
        description: "Appearence Editor v0.2",
      },
      {
        path: "/projects/ouncebt/PresetEditor-0.2.webp",
        description: "Preset Editor v0.2",
      },
      {
        path: "/projects/ouncebt/CompactHomepage-0.2.webp",
        description: "Compact Homepage v0.2",
      },
    ],
  },
  {
    name: "EdGo",
    type: ["Mobile App"],
    timeframe: "2026-Ongoing",
    technologies_and_frameworks: ["React Native", "Effect-TS", "DrizzleORM"],
    github: "https://github.com/jchu634/edgo",
    brief: "3rd Party Client App for Ed Discussion",
    description: `EdGo is a local-first client for the Ed Discussion forum platform.
    `,
    images: [
      {
        path: "/projects/edgo/darkMode_foldable_homepage.jpg",
        description: "Homepage (Foldable)(v0.5)",
      },
      {
        path: "/projects/edgo/darkMode_foldable_course.jpg",
        description: "Course Page (Foldable)(v0.5)",
      },
    ],
    images_dark: [
      {
        path: "/projects/edgo/darkMode_course.jpg",
        description: "Course Page (v0.5)",
      },
      {
        path: "/projects/edgo/darkMode_homepage.jpg",
        description: "Homepage (v0.5)",
      },
      {
        path: "/projects/edgo/darkMode_question.jpg",
        description: "Question (v0.5)",
      },
      {
        path: "/projects/edgo/darkMode_course-0.4.jpg",
        description: "Course Page (v0.4)",
      },
      {
        path: "/projects/edgo/darkMode_homepage-0.4.jpg",
        description: "Homepage (v0.4)",
      },
      {
        path: "/projects/edgo/darkMode_question-0.4.jpg",
        description: "Question (v0.4)",
      },
    ],
    images_light: [
      {
        path: "/projects/edgo/lightMode_course.jpg",
        description: "Course Page (v0.5)",
      },
      {
        path: "/projects/edgo/lightMode_homepage.jpg",
        description: "Homepage (v0.5)",
      },
      {
        path: "/projects/edgo/lightMode_question.jpg",
        description: "Question Page (v0.5)",
      },
      {
        path: "/projects/edgo/lightMode_course-0.4.jpg",
        description: "Course Page (v0.4)",
      },
      {
        path: "/projects/edgo/lightMode_homepage-0.4.jpg",
        description: "Homepage (v0.4)",
      },
      {
        path: "/projects/edgo/lightMode_question-0.4.jpg",
        description: "Question Page (v0.4)",
      },
    ],
  },
  {
    name: "HA-Components",
    type: ["Application"],
    timeframe: "2025-Ongoing",
    technologies_and_frameworks: [
      "NextJS",
      "TailwindCSS",
      "react",
      "Home Assistant",
    ],
    github: "https://github.com/jchu634/ha-components",
    website: "https://hacomponents.keshuac.com/",
    brief: "Component Framework for building custom Home Assistant Dashboards.",
    description: `HAComponents is a component framework inspired by ShadCN/ui.
    It allows a user to freely style and create components which integrate into Home Assistant.
    `,
    images: [
      {
        path: "/projects/hacomponents/components_light.webp",
        description: "Components",
      },
    ],
    images_dark: [
      {
        path: "/projects/hacomponents/homepage_dark.webp",
        description: "Homepage",
      },
    ],
    images_light: [
      {
        path: "/projects/hacomponents/homepage_light.webp",
        description: "Homepage",
      },
    ],
  },
  {
    name: "OPFS Browser",
    type: ["Application"],
    timeframe: "2025-Ongoing",
    technologies_and_frameworks: ["Vite", "TailwindCSS", "Firefox Addons"],
    github: "https://github.com/jchu634/opfs-browser",
    website: "https://addons.mozilla.org/en-US/firefox/addon/opfs-browser/",
    brief: "Web Browser Extension for viewing the OPFS in the Devtools.",
    description: `OPFS Browser is a Firefox addon created so that I could have a way to easily debug Origin Private File System (OPFS) issues.
    This was directly created in response to frustrations in debugging Inkproof on Firefox as there was no extension to do so unlike on Chrome.
    `,
    images: [
      {
        path: "/projects/opfs-browser/opfs-browser-screenshot.webp",
        description: "Extension Preview",
      },
    ],
  },
  {
    name: "Subtext",
    type: ["Application"],
    timeframe: "2024-Ongoing",
    technologies_and_frameworks: [
      "Astro",
      "Next.JS",
      "TailwindCSS",
      "InnoSetup",
      "Python",
      "pywebview",
      "Whisper",
    ],
    github: "https://github.com/jchu634/subtext-app",
    website: "https://subtextapp.cc/",
    brief: "A Local AI Subtitling app.",
    description:
      "Subtext is an easy to use subtitling app, which allows an user to utilise AI models to generate subtitles entirely on device.",
    images_dark: [
      {
        path: "/projects/subtextapp/ScreenshotDark.webp",
        description: "App",
      },
      {
        path: "/projects/subtextapp/SiteDark.webp",
        description: "Website",
      },
    ],
    images_light: [
      {
        path: "/projects/subtextapp/ScreenshotLight.webp",
        description: "App",
      },
      {
        path: "/projects/subtextapp/SiteLight.webp",
        description: "Website",
      },
    ],
  },
  {
    name: "Portfolio Website",
    type: ["Website"],
    timeframe: "2023-Ongoing",
    technologies_and_frameworks: ["Next.JS", "TailwindCSS"],
    github: "https://github.com/jchu634/portfolio",
    website: "/",
    brief: "This very website! 😊",
    description:
      "This very website you are on right now! This website is built using Next.JS and TailwindCSS. The gallery shows the final v2 design, followed by the original v1 design.",
    images_dark: [
      {
        path: "/projects/portfolio/v2/home_dark.webp",
        description: "Homepage (v2)",
      },
      {
        path: "/projects/portfolio/v2/projects_dark.webp",
        description: "Projects (v2)",
      },
      {
        path: "/projects/portfolio/v2/mobile_dark.webp",
        description: "Mobile (v2)",
      },
      {
        path: "/projects/portfolio/v1/home_dark.webp",
        description: "Homepage (v1)",
      },
      {
        path: "/projects/portfolio/v1/blog_dark.webp",
        description: "Blog (v1)",
      },
      {
        path: "/projects/portfolio/v1/projects_dark.webp",
        description: "Projects (v1)",
      },
      {
        path: "/projects/portfolio/v1/mobile_dark.webp",
        description: "Mobile (v1)",
      },
    ],
    images_light: [
      {
        path: "/projects/portfolio/v2/home_light.webp",
        description: "Homepage (v2)",
      },
      {
        path: "/projects/portfolio/v2/projects_light.webp",
        description: "Projects (v2)",
      },
      {
        path: "/projects/portfolio/v2/mobile_light.webp",
        description: "Mobile (v2)",
      },
      {
        path: "/projects/portfolio/v1/home_light.webp",
        description: "Homepage (v1)",
      },
      {
        path: "/projects/portfolio/v1/blog_light.webp",
        description: "Blog (v1)",
      },
      {
        path: "/projects/portfolio/v1/projects_light.webp",
        description: "Projects (v1)",
      },
      {
        path: "/projects/portfolio/v1/mobile_light.webp",
        description: "Mobile (v1)",
      },
    ],
  },
  {
    name: "Motospeed X6 Utilities",
    type: ["Application"],
    timeframe: "2026",
    technologies_and_frameworks: ["Rust"],
    github: "https://github.com/jchu634/Motospeed-x6-Utilities",
    download:
      "https://github.com/jchu634/Motospeed-x6-Utilities/releases/latest",
    brief: "Reverse Engineered Motospeed X6 tools",
    website: "/blog/00011.motospeed-x6",
    description: `Tools that I built for the Motospeed X6 gaming mouse.
    - X6 Battery Utility: A system tray app that shows the battery status of the mouse.
    - X6 Experimental WebHID utility: A WebHID configuration tool that allows you to configure your mouse via WebHID.
    Based on my reverse engineering into its configuration HID commands, writeup available at my blog.
    `,
  },
  {
    name: "Typing-Automation-Tools",
    type: ["Application"],
    timeframe: "2025",
    technologies_and_frameworks: ["C++", "Win32"],
    github: "https://github.com/jchu634/Typing-Automation-Tools",
    download:
      "https://github.com/jchu634/Typing-Automation-Tools/releases/latest",
    brief: "Useful Typing Windows Tools",
    description: `Two tools that I made for debugging before polishing up for release
    - type-at-wpm: A tool that types text you give it at a given WPM.
    - type-clipboard: A Windows tray application that types out text in the clipboard.
      (Really useful to send text into a Proxmox noVNC terminal.)
    `,
  },
  {
    name: "Inkproof",
    type: ["Website"],
    timeframe: "2025",
    technologies_and_frameworks: ["Next.JS", "TailwindCSS", "TypeScript"],
    github: "https://github.com/jchu634/Inkproof",
    website: "https://inkproof.keshuac.com",
    brief: "A modern ePUB Editor",
    description: `Inkproof is an pet project that I really wanted to exist.
      It is also my entry to the Bolt.new 2025 Hackathon.
      The project is primarily designed for client-side use, heavily utilising the Origin Private File System (OPFS).`,
    images_dark: [
      {
        path: "/projects/inkproof/inkproof_editor_dark.webp",
        description: "Editor",
      },
    ],
    images_light: [
      {
        path: "/projects/inkproof/inkproof_editor_light.webp",
        description: "Editor",
      },
    ],
  },
  {
    name: "Ryzen AI Subtitles",
    type: ["Application"],
    timeframe: "2024",
    technologies_and_frameworks: [
      "Next.JS",
      "TailwindCSS",
      "Python",
      "Ryzen AI Software",
      "pywebview",
      "Whisper",
    ],
    github: "https://github.com/jchu634/SubtitleProject",
    website: "https://www.hackster.io/jchu634/ryzen-ai-subtitling-5ead7f",
    brief: "Real-Time Captions using the Ryzen AI NPU",
    description:
      "A Submission for the AMD Pervasive AI Developer Challenge.\nAn subtitling program which uses Whisper on a Ryzen AI NPU to generate real-time subtitles for an audio source.",
    images: [
      {
        path: "/projects/ryzensubtitles/Certificates for the Winning Team.jpg",
      },
    ],
    images_light: [
      { path: "/projects/ryzensubtitles/simple_light.webp" },
      { path: "/projects/ryzensubtitles/complex_light.webp" },
    ],
    images_dark: [
      { path: "/projects/ryzensubtitles/simple_dark.webp" },
      { path: "/projects/ryzensubtitles/complex_dark.webp" },
    ],
    cert: "https://utfs.io/f/NQ2gjwtsCGtKCqzKLe2jLhGCvurfiFms5UkNDxORWnd0pSE1",
  },
  {
    name: "CodeCritters",
    timeframe: "2023",
    type: ["Application", "Website"],
    technologies_and_frameworks: [
      "Python",
      "PyInstaller",
      "InnoSetup",
      "FastAPI",
      "TensorFlow",
      "PyTorch",
      "pywebview",
    ],
    brief: "A Application/Website for Insect identification using ML",
    description:
      "CodeCritters is an website and local application which uses Machine Learning to predict what an image submitted by an user contains based on the model chosen.\n" +
      "The frontend is built using React and integrates with Firebase Authentication and Databases.\n" +
      "The backend is an RestFul API built using FastAPI.\n" +
      "The local app bundles the website and backend using pywebview, compiles it via PyInstaller and finally bundles it using InnoSetup.",

    github:
      "https://github.com/uoa-compsci399-s2-2023/capstone-project-team-34-code-critters",
    website: "https://codecritters.live/",
    download:
      "https://github.com/uoa-compsci399-s2-2023/capstone-project-team-34-code-critters/releases/tag/v1.2.4",
    images_light: [
      { path: "/projects/codecritters/codecritters_light.webp" },
      { path: "/projects/codecritters/codecritters_upload_light.webp" },
      { path: "/projects/codecritters/codecritters_predictions_light.webp" },
      {
        path: "/projects/codecritters/codecritters_predictions_about_light.webp",
      },
    ],
    images_dark: [
      { path: "/projects/codecritters/codecritters_dark.webp" },
      { path: "/projects/codecritters/codecritters_upload_dark.webp" },
      { path: "/projects/codecritters/codecritters_predictions_dark.webp" },
      {
        path: "/projects/codecritters/codecritters_predictions_about_dark.webp",
      },
    ],
  },
  {
    name: "CodeCritters Flutter App",
    timeframe: "2023",
    type: ["Application"],
    technologies_and_frameworks: ["Flutter", "Dart", "Tensorflow"],
    brief: "A Android Application for Insect identification using ML",
    description:
      "This is an sister android camera application for CodeCritters which allows users to take photos and get inference results via a local TensorFlowLite model.\n" +
      "This app is fully functional, and although it was never publicly visible on the Google Play Store, it is still available for download via Github releases.",
    github:
      "https://github.com/uoa-compsci399-s2-2023/capstone-project-team-34-code-critters-flutterapp",
    download:
      "https://github.com/uoa-compsci399-s2-2023/capstone-project-team-34-code-critters-flutterapp/releases/tag/v1.0.0",
    images: [
      { path: "/projects/codecrittersapp/codecrittersapp.jpg" },
      { path: "/projects/codecrittersapp/codecrittersapp_prediction.webp" },
    ],
  },
  {
    name: "Shorts Redirector",
    type: ["Application"],
    timeframe: "2023",
    technologies_and_frameworks: ["HTML", "CSS", "VanillaJS"],
    brief: "Chrome Extension for Redirecting YouTube Shorts",
    description:
      "A Chrome Extension which automatically redirects YouTube Shorts from the Shorts player to the General YouTube player.\n" +
      "This was never published to the Chrome Web Store as I found there existed an already published extension which did the same thing after I finished this.",
    github: "https://github.com/jchu634/ShortsRedirector",
  },
  {
    name: "Loopy-Desktop",
    type: ["Application"],
    timeframe: "2022 - 2023",
    technologies_and_frameworks: ["Electron", "HTML", "CSS", "VanillaJS"],
    brief: "Desktop Application for visualising Systems",
    description:
      "This is a Electron wrapper for Loopy, an open source web application which allows users to visualise systems.\n" +
      "Additionally, this fork adds the ability to create and save GIFs of the visualisations.",
    github: "https://github.com/jchu634/loopy-desktop",
    download: "https://github.com/jchu634/loopy-desktop/releases/tag/v1.2.1",
    images: [
      { path: "/projects/loopy/Loopy.webp" },
      { path: "/projects/loopy/loopy_example.webp" },
    ],
    videos: [{ path: "/projects/loopy/loopy_output.mp4" }],
  },
  {
    name: "Fakman",
    type: ["Game"],
    timeframe: "2021",
    technologies_and_frameworks: ["Unity", "C#"],
    brief: "Unity Pacman Clone",
    description:
      "This is a Pacman clone made as a learning project for Unity and C#.\n" +
      "This game has a playable windows build and a webGL build which can be played in your browser through the link below",
    github: "https://github.com/jchu634/fakman",
    website: "/projects/games/Fakman",
    images: [{ path: "/projects/fakman/Fakman.webp" }],
  },
  {
    name: "Brookshear Machine Simulator",
    type: ["Application"],
    timeframe: "2019",
    technologies_and_frameworks: ["VB", "Python"],
    brief: "Its a Brookshear Machine Simulator",
    description:
      "A Brookshear Machine Simulator built using Visual Basic and Python.",
    github:
      "https://github.com/Keshuac/BrookShear-Machine-Emulator-.py-and-.vb",
  },
];
