// import
import { type projectDetail } from './types'
import shazamCoverImg from './assets/webpImages/shazamCover.webp'
import ragCoverImg from './assets/webpImages/ragCover.webp'
import spaceWavesAiImg from './assets/webpImages/spaceWavesAi.webp'
import llmFineTuneCoverImg from './assets/webpImages/llmfinetune.webp'

export interface AppConfig {
  userName: string
  resumePath: string
  resumeDownloadName: string
  userEmail: string
  collaborateMailSubject: string
  hireMailSubject: string
  mailBody: string
  mySkills: { [key: string]: string }
  myProjects: projectDetail[]
  linkedInUrl: string
  githubUrl: string
}

export const allSkills: { [key: string]: string } = {
  aws: 'https://api.iconify.design/skill-icons/aws-light.svg',
  cmd: 'https://api.iconify.design/flat-color-icons/command-line.svg',
  django: 'https://api.iconify.design/material-icon-theme/django.svg',
  docker: 'https://api.iconify.design/material-icon-theme/docker.svg',
  expressJs: 'https://api.iconify.design/skill-icons/expressjs-light.svg',
  fastApi: 'https://api.iconify.design/devicon/fastapi.svg',
  flask: 'https://api.iconify.design/skill-icons/flask-light.svg',
  googleCloud: 'https://api.iconify.design/devicon/googlecloud.svg',
  gsap: 'https://cdn.simpleicons.org/gsap/gsap',
  javascript: 'https://api.iconify.design/material-icon-theme/javascript.svg',
  jupyterNotebook: 'https://api.iconify.design/devicon/jupyter-wordmark.svg',
  leetcode: 'https://api.iconify.design/devicon/leetcode.svg',
  mongoDb: 'https://api.iconify.design/logos/mongodb-icon.svg',
  neuralNetwork: 'https://cdn.simpleicons.org/cnn/light',
  nextJs: 'https://api.iconify.design/skill-icons/nextjs-dark.svg',
  nodeJs: 'https://api.iconify.design/logos/nodejs-icon.svg',
  numpy: 'https://api.iconify.design/devicon/numpy.svg',
  opencv: 'https://api.iconify.design/devicon/opencv.svg',
  postgreSql: 'https://api.iconify.design/skill-icons/postgresql-light.svg',
  pytest: 'https://api.iconify.design/devicon/pytest.svg',
  python: 'https://api.iconify.design/material-icon-theme/python.svg',
  pytorch: 'https://api.iconify.design/devicon/pytorch.svg',
  qdrant: 'https://api.iconify.design/logos/qdrant.svg',
  react: 'https://api.iconify.design/material-icon-theme/react-ts.svg',
  selenium: 'https://api.iconify.design/skill-icons/selenium.svg',
  sqlAlchemy: 'https://cdn.simpleicons.org/mysql/mysql',
  tailwind: 'https://api.iconify.design/devicon/tailwindcss.svg',
  typescript: 'https://api.iconify.design/logos/typescript-icon.svg',
  vite: 'https://api.iconify.design/skill-icons/vite-dark.svg',
  chromeExt: 'https://api.iconify.design/logos/chrome-web-store.svg'
}

const myProjects: projectDetail[] = [
  {
    name: 'Binance Trading Bot',
    description:
      'An automated cryptocurrency trading bot built using Python. It is designed to interact with the Binance exchange, analyze market data, execute trades automatically, and help streamline trading strategies.',
    url: 'https://github.com/Akarshscripts/Binance-Trading-Bot',
    image: shazamCoverImg,
    skills: [
      allSkills.python,
      allSkills.docker,
      allSkills.fastApi,
      allSkills.aws,
      allSkills.postgreSql
    ]
  },
  {
    name: 'URL Shortener',
    description:
      'A lightweight web application that converts long URLs into shorter, easier-to-share links while maintaining fast redirection and efficient storage.',
    url: 'https://github.com/Akarshscripts/Url-Shortner',
    image: ragCoverImg,
    skills: [
      allSkills.javascript,
      allSkills.nodeJs,
      allSkills.react,
      allSkills.mongoDb,
      allSkills.expressJs
    ]
  },
  {
    name: 'Air Mouse',
    description:
      'A computer-vision-based project that transforms hand movements into mouse controls. It uses image processing techniques to provide a touch-free interaction experience.',
    url: 'https://github.com/Akarshscripts/Air-Mouse',
    image: spaceWavesAiImg,
    skills: [
      allSkills.python,
      allSkills.opencv,
      allSkills.numpy,
      allSkills.pytorch
    ]
  },
  {
    name: 'Music Wizard',
    description:
      'An intelligent music application designed to improve music discovery and create a more personalized listening experience for users.',
    url: 'https://github.com/Akarshscripts/Music-Wizard',
    image: llmFineTuneCoverImg,
    skills: [
      allSkills.python,
      allSkills.react,
      allSkills.fastApi,
      allSkills.postgreSql
    ]
  }
]

export const appConfig: AppConfig = {
  userName: 'Aakarsh muskan',
  resumePath: '/Resume.pdf',
  resumeDownloadName: 'Aakarsh Muskan CV.pdf',
  userEmail: 'kumarakarsh200@gmail.com',
  collaborateMailSubject: "Let's collaborate",
  hireMailSubject: 'Interested in hiring',
  mailBody: 'Hi Aakarsh,\n\nI wanted to reach out regarding ',
  mySkills: allSkills,
  myProjects: myProjects,
  linkedInUrl: 'https://www.linkedin.com/in/akarsh-muskan-347242423',
  githubUrl: 'https://github.com/Akarshscripts'
}
