import { motion, useScroll, useSpring } from 'framer-motion';
import {
  FaAngular,
  FaArrowUp,
  FaGithub,
  FaJava,
  FaLinkedin,
  FaPython,
  FaReact,
  FaUserGraduate,
} from 'react-icons/fa';
import {
  FiBook,
  FiBriefcase,
  FiCode,
  FiDownload,
  FiMail,
  FiMapPin,
  FiMoon,
  FiPhone,
  FiSun,
  FiMenu,
  FiX,
} from 'react-icons/fi';
import { IoIosRocket } from 'react-icons/io';
import { MdDashboardCustomize } from 'react-icons/md';
import { SiMysql, SiTypescript } from 'react-icons/si';
import { useEffect, useState, type ReactNode } from 'react';
import { SectionHeading } from './components/SectionHeading';
import heroImage from './components/SE-IMAGE-1.jpg';
import aboutImage from './components/SE-Image-2.jpg';
import skillsImage from './components/SE-IMG-Tech.png';
import contactImage from './components/se-contact.jpg';

type NavItem = {
  id: string;
  label: string;
};

const navItems: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

const socialLinks = [
  { href: 'https://github.com/Nirmitha-n', label: 'GitHub', icon: <FaGithub size={18} /> },
  { href: 'https://www.linkedin.com/in/nirmitha-n-4959722a7/', label: 'LinkedIn', icon: <FaLinkedin size={18} /> },
];

const Reveal = ({ children, delay = 0 }: { children: ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.55, delay }}
  >
    {children}
  </motion.div>
);

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    if (window.location.hash) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 },
    );

    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    const handleScroll = () => setShowScrollTop(window.scrollY > 500);
    handleScroll();
    window.addEventListener('scroll', handleScroll);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleResumeDownload = () => {
    const link = document.createElement('a');
    link.href = '/Nirmitha_MCA_CV.pdf';
    link.download = 'Nirmitha-N-Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className={`portfolio-shell theme-${theme} min-h-screen bg-white text-slate-800`}>
      <motion.div className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-blue-500 via-blue-600 to-sky-500" style={{ scaleX }} />

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="#home" className="text-lg font-semibold tracking-[0.28em] text-slate-900" onClick={() => setIsMenuOpen(false)}>
            NIRMITHA
          </a>

          <div className="flex items-center gap-3 lg:gap-6">
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-blue-200 hover:text-blue-600"
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              aria-pressed={theme === 'dark'}
              onClick={() => setTheme((current) => current === 'light' ? 'dark' : 'light')}
            >
              {theme === 'light' ? <FiMoon size={18} /> : <FiSun size={18} />}
            </button>

            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 lg:hidden"
              aria-label="Toggle navigation"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              {isMenuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>

            <nav className="hidden items-center gap-6 lg:flex">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`text-sm transition ${activeSection === item.id ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900'}`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {isMenuOpen ? (
          <div id="mobile-navigation" className="border-t border-slate-200 bg-white/95 px-4 py-4 shadow-sm lg:hidden sm:px-6">
            <div className="mx-auto flex max-w-7xl flex-col gap-2">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`rounded-2xl px-3 py-2 text-sm font-medium transition ${activeSection === item.id ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'}`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        ) : null}
      </header>

      <main>
        <section id="home" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="hero-panel relative overflow-hidden rounded-[2.5rem] border border-slate-200 p-8 shadow-[0_30px_70px_-30px_rgba(37,99,235,0.35)] lg:p-12">

            <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
              <Reveal>
                <div className="max-w-2xl">
                  <p className="mb-4 inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                    <IoIosRocket className="mr-2" /> Building thoughtful software experiences
                  </p>
                  <h1 className="text-4xl font-semibold leading-[0.95] text-slate-900 sm:text-5xl lg:text-6xl">
                    Hi, I’m <span className="text-orange-500">Nirmitha N</span>
                  </h1>
                  <div className="mt-5 inline-flex rounded-2xl border border-blue-100 bg-white/80 px-4 py-3 shadow-sm">
                    <span className="text-lg font-semibold text-slate-900">Java Full Stack Developer</span>
                  </div>
                  <p className="mt-4 text-lg text-slate-600 sm:text-xl">
                    MCA Graduate | Department Topper (CGPA:9.56/10)
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium text-slate-700">
                    <span className="rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm">Angular Developer</span>
                    <span className="rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm">Java • Python • MySQL</span>
                  </div>
                  <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600">
                    MCA Graduate and Department Topper with strong skills in Java, Angular, Python, MySQL, and Web Development. Passionate about building responsive and scalable applications while continuously learning modern technologies.
                  </p>
                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <button
                      onClick={handleResumeDownload}
                      className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-600 to-sky-500 px-5 py-3 font-medium text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5"
                    >
                      <FiDownload className="mr-2" /> Download Resume
                    </button>
                    <a
                      href="#contact"
                      className="inline-flex items-center rounded-full border border-slate-200 bg-white px-5 py-3 font-medium text-slate-700 transition hover:border-blue-200 hover:text-blue-600"
                    >
                      <FiMail className="mr-2" /> Contact Me
                    </a>
                    <div className="flex items-center gap-2">
                      {socialLinks.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={link.label}
                          className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-600"
                        >
                          {link.icon}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.1}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative rounded-[2rem] border border-slate-200 bg-white/90 p-3 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.16)]"
                >
                  <div className="overflow-hidden rounded-[1.5rem] border border-blue-100 bg-slate-50 p-2 sm:p-3">
                    <img
                      src={heroImage}
                      alt="Developer illustration"
                      className="h-full w-full rounded-[1.2rem] object-cover"
                    />
                  </div>
                </motion.div>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-center gap-8 rounded-[2.5rem] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.10)] lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-4">
                <img src={aboutImage} alt="About me illustration" className="h-full w-full rounded-[1.5rem] object-cover" />
              </div>
              <div>
                <SectionHeading eyebrow="Profile" title="About Me" description="MCA Graduate and Department Topper with a CGPA of 9.56, possessing strong skills in Java, Angular, Python, MySQL, and Web Development. Experienced through software development internships and academic projects. Seeking an opportunity to contribute to innovative software solutions while continuously enhancing technical and professional expertise." />
              </div>
            </div>
          </Reveal>
        </section>

        <section id="education" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Academic Journey" title="Education" />
          <div className="grid gap-6 lg:grid-cols-2">
            {[
              {
                title: 'Master of Computer Applications',
                institution: 'Sir M. Visvesvaraya Institute of Technology',
                details: 'CGPA: 9.56/10 • Department Topper',
              },
              {
                title: 'Bachelor of Computer Applications',
                institution: 'Maharani Cluster University',
                details: 'CGPA: 7.92',
              },
              {
                title: 'PUC',
                institution: 'Govt. PU College for Girls, Malleshwaram',
                details: '',
              },
              {
                title: 'SSLC',
                institution: 'Bhavasara English School',
                details: '',
              },
            ].map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <motion.div whileHover={{ y: -6, scale: 1.01 }} className="rounded-[1.5rem] border border-slate-200 bg-white p-7 shadow-sm transition hover:border-blue-200">
                  <div className="flex items-center gap-3 text-blue-600">
                    <FaUserGraduate />
                    <h3 className="text-xl font-semibold text-slate-900">{item.title}</h3>
                  </div>
                  <p className="mt-4 text-lg text-slate-700">{item.institution}</p>
                  {item.details && <p className="mt-2 text-sm text-slate-500">{item.details}</p>}
                </motion.div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-[2.5rem] border border-slate-200 bg-slate-50 p-6 lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-4">
              <img src={skillsImage} alt="Technical skills illustration" className="h-full w-full rounded-[1.5rem] object-cover" />
            </div>
            <div>
              <SectionHeading eyebrow="Capabilities" title="Technical Skills" />
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {[
                  {
                    title: 'Programming Languages',
                    items: ['Java', 'Python', 'C', 'C#', '.NET'],
                    icon: <FaJava className="text-blue-600" size={20} />,
                  },
                  {
                    title: 'Web Technologies',
                    items: ['Angular', 'React', 'HTML', 'CSS', 'JavaScript'],
                    icon: <FaAngular className="text-blue-600" size={20} />,
                  },
                  {
                    title: 'Database',
                    items: ['MySQL'],
                    icon: <SiMysql className="text-blue-600" size={20} />,
                  },
                  {
                    title: 'Data Analytics & ML',
                    items: ['Data Preprocessing', 'EDA', 'Basic Machine Learning'],
                    icon: <FaPython className="text-blue-600" size={20} />,
                  },
                  {
                    title: 'Tools',
                    items: ['Jupyter Notebook', 'Pandas', 'NumPy', 'Matplotlib', 'Power BI', 'Tableau'],
                    icon: <FiCode className="text-blue-600" size={20} />,
                  },
                  {
                    title: 'Modern Stack',
                    items: ['TypeScript', 'Tailwind CSS', 'React', 'Bootstrap'],
                    icon: <SiTypescript className="text-blue-600" size={20} />,
                  },
                  {
                    title: 'AI Engineering',
                    items: ['Google Gemini', 'LangChain', 'Retrieval-Augmented Generation (RAG)', 'Large Language Models (LLMs)', 'AI Agents'],
                    icon: <FiCode className="text-blue-600" size={20} />,
                  },
                  {
                    title: 'Engineering',
                    items: ['Full Stack Development', 'Forward Deployed Engineering', 'Requirements Analysis', 'Stakeholder Interaction', 'Problem Discovery', 'Solution Development'],
                    icon: <FiBriefcase className="text-blue-600" size={20} />,
                  },
                  {
                    title: 'Backend & Tools',
                    items: ['Spring Boot', 'Hibernate', 'SQL', 'Git'],
                    icon: <FiCode className="text-blue-600" size={20} />,
                  },
                ].map((group, index) => (
                  <Reveal key={group.title} delay={index * 0.06}>
                    <motion.div whileHover={{ y: -4, scale: 1.01 }} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
                      <div className="flex items-center gap-3">
                        {group.icon}
                        <h3 className="text-xl font-semibold text-slate-900">{group.title}</h3>
                      </div>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {group.items.map((item) => (
                          <span key={item} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-700">
                            {item}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Professional Background" title="Experience" />
          <div className="relative space-y-5 before:absolute before:bottom-8 before:left-[1.15rem] before:top-8 before:w-px before:bg-slate-200 sm:before:left-[1.35rem]">
            {[
              {
                company: 'THINK41',
                role: 'Full Stack Engineering Trainee',
                period: 'November 2026 – December 2026',
                details: [
                  'Gained hands-on experience in end-to-end full-stack development, from requirements analysis to production-oriented workflows.',
                  'Developed an internal AI-powered company knowledge assistant using Google Gemini, LangChain, and RAG.',
                  'Explored Forward Deployed Engineering (FDE), focusing on translating business requirements into technical solutions.',
                ],
              },
              {
                company: 'Eastencher Software Private Limited',
                role: 'Software Developer Intern',
                period: '',
                details: [
                  'Developed responsive web applications using Angular, HTML, CSS, Bootstrap, and JavaScript.',
                  'Implemented Angular Components, Services, Routing, Reactive Forms, and REST API integration.',
                  'Collaborated with backend developers to implement features and resolve integration issues.',
                  'Used Git and GitHub for version control and team collaboration.',
                ],
              },
            ].map((experience, index) => (
              <Reveal key={experience.company} delay={index * 0.08}>
                <article className="relative ml-0 rounded-[1.5rem] border border-slate-200 bg-white p-6 pl-14 shadow-sm sm:ml-2 sm:p-8 sm:pl-16">
                  <span className="absolute left-[0.88rem] top-8 z-10 flex h-3 w-3 items-center justify-center rounded-full border-2 border-blue-600 bg-slate-900 sm:left-[1.08rem]">
                    <span className="h-1 w-1 rounded-full bg-blue-600" />
                  </span>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900 sm:text-2xl">{experience.role}</h3>
                      <p className="mt-2 text-lg text-blue-600">{experience.company}</p>
                    </div>
                    {experience.period ? <p className="text-sm font-medium text-slate-500">{experience.period}</p> : null}
                  </div>
                  <ul className="mt-6 list-disc space-y-3 pl-5 text-slate-600 marker:text-blue-600">
                    {experience.details.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Selected Work" title="Projects" />
          <div className="grid gap-6 lg:grid-cols-2">
            {[
              {
                category: 'Academic Project',
                title: 'Course Registration System',
                tech: ['Java', 'JDBC', 'MySQL', 'Java Swing'],
                details: [],
                description:
                  'Developed a desktop application using Java Swing and JDBC with features including Login & Registration, Course Management, Profile View, and Logout.',
              },
              {
                category: 'Academic Project',
                title: 'IoT Enabled Road Accident Risk Prediction using Random Forest Machine Learning Algorithm',
                tech: ['Python', 'Arduino Uno', 'Random Forest', 'Ultrasonic Sensor', 'Rain Sensor', 'LDR Sensor'],
                details: [],
                description:
                  'Developed an IoT-based accident risk prediction system integrating Arduino sensors with a Random Forest machine learning model for accident risk analysis.',
              },
              {
                category: 'AI Engineering',
                title: 'Internal AI-Powered Company Knowledge Assistant',
                tech: ['Python', 'Google Gemini', 'LangChain', 'RAG'],
                description: '',
                details: [
                  'Developed an internal AI agent to help sales teams, employees, and team leads retrieve company project information.',
                  'Integrated Google Gemini as the LLM to understand user queries and generate contextual responses.',
                  'Implemented RAG to retrieve relevant information from internal company documents.',
                  'Used LangChain to build the AI agent workflow and connect document retrieval with LLM capabilities.',
                ],
              },
              {
                category: 'FDE / Client Solution',
                title: 'VRL Logistics – Stakeholder Discovery and Pilot Solution',
                tech: [],
                description: '',
                details: [
                  'Worked on an FDE project for VRL Logistics.',
                  'Developed a Slack bot to interact with stakeholders and understand their day-to-day workflows and challenges.',
                  'Gathered stakeholder responses to identify recurring problems and common operational issues.',
                  'Analysed the collected insights to identify shared pain points.',
                  'Presented a pilot solution to the clients based on the identified problems.',
                ],
              },
            ].map((project, index) => (
              <Reveal key={project.title} delay={index * 0.08}>
                <motion.article whileHover={{ y: -4 }} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600">{project.category}</p>
                  <h3 className="mt-3 text-xl font-semibold leading-snug text-slate-900">{project.title}</h3>
                  {project.tech.length ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tech.map((item) => (
                        <span key={item} className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-sm text-blue-700">
                          {item}
                        </span>
                      ))}
                    </div>
                  ) : null}
                  {project.description ? <p className="mt-5 text-base leading-7 text-slate-600">{project.description}</p> : null}
                  {project.details.length ? (
                    <ul className="mt-5 list-disc space-y-3 pl-5 text-base leading-7 text-slate-600 marker:text-blue-600">
                      {project.details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  ) : null}
                </motion.article>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="certifications" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Learning" title="Certifications" />
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { title: 'Java Full Stack Development', provider: 'Besant Technologies' },
              { title: 'Python Bootcamp from Zero to Hero', provider: 'Udemy' },
            ].map((cert, index) => (
              <Reveal key={cert.title} delay={index * 0.08}>
                <motion.div whileHover={{ y: -4, scale: 1.01 }} className="rounded-[1.5rem] border border-slate-200 bg-white p-7 shadow-sm">
                  <p className="text-sm uppercase tracking-[0.3em] text-blue-600">Certificate</p>
                  <h3 className="mt-3 text-xl font-semibold text-slate-900">{cert.title}</h3>
                  <p className="mt-2 text-slate-600">{cert.provider}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="Beyond Code" title="Leadership & Interests" />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[
              'MCA Department Topper (CGPA: 9.56/10)',
              'Led Throwball Teams in School and College',
              'Volunteered and Anchored in 5+ Tech Fests',
              'Runs a YouTube Channel on Lifestyle',
              'Hobbies: Singing and Reading Books',
            ].map((item, index) => (
              <Reveal key={item} delay={index * 0.05}>
                <motion.div whileHover={{ y: -4, scale: 1.01 }} className="rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-3 text-blue-600">
                    <FiBook />
                    <span className="text-sm font-medium uppercase tracking-[0.3em]">Interest</span>
                  </div>
                  <p className="mt-4 text-lg text-slate-700">{item}</p>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid items-center gap-8 rounded-[2.5rem] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_-20px_rgba(15,23,42,0.10)] lg:grid-cols-[0.9fr_1.1fr] lg:p-10">
              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-4">
                <img src={contactImage} alt="Contact illustration" className="h-full w-full rounded-[1.5rem] object-cover" />
              </div>
              <div>
                <SectionHeading eyebrow="Let’s connect" title="Contact" description="Open to opportunities where I can contribute to thoughtful, high-impact software products and collaborate with strong teams." />
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {[
                    { icon: <FiPhone size={20} />, label: 'Phone', value: '+91 7975131787', href: 'tel:+917975131787' },
                    { icon: <FiMail size={20} />, label: 'Email', value: 'nirmithan2003@gmail.com', href: 'mailto:nirmithan2003@gmail.com' },
                    { icon: <FiMapPin size={20} />, label: 'Location', value: 'Bangalore, Karnataka, India', href: 'https://maps.google.com/?q=Bangalore+Karnataka+India' },
                    { icon: <FaLinkedin size={20} />, label: 'LinkedIn', value: 'nirmitha-n-4959722a7', href: 'https://www.linkedin.com/in/nirmitha-n-4959722a7/' },
                  ].map((item, index) => (
                    <Reveal key={item.label} delay={index * 0.04}>
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="flex h-full flex-col rounded-[1.5rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_60px_-20px_rgba(37,99,235,0.18)]"
                      >
                        <div className="flex items-center gap-3 text-blue-600">
                          {item.icon}
                          <p className="text-sm font-medium uppercase tracking-[0.2em]">{item.label}</p>
                        </div>
                        <p className="mt-4 text-slate-700">{item.value}</p>
                      </a>
                    </Reveal>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href="https://github.com/Nirmitha-n" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-600">
                    <FaGithub size={18} />
                  </a>
                  <a href="https://www.linkedin.com/in/nirmitha-n-4959722a7/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5">
                    <FaLinkedin size={18} />
                  </a>
                  <button onClick={handleResumeDownload} aria-label="Download resume" className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:-translate-y-0.5 hover:border-blue-200 hover:text-blue-600">
                    <FiDownload size={18} />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      {showScrollTop ? (
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-lg shadow-blue-500/20"
          aria-label="Scroll to top"
        >
          <FaArrowUp />
        </motion.button>
      ) : null}

      <footer className="border-t border-slate-200 bg-slate-50 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">© 2026 Nirmitha N. All rights reserved.</p>
          <div className="flex gap-4 text-slate-600">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.label}
                className="transition duration-200 hover:-translate-y-0.5 hover:text-blue-600"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
