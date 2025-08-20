"use client"
import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Twitter, ExternalLink, Mail, Phone, MapPin, ChevronDown, Menu, X, Download, Eye, Star, GitBranch, Send, Code, Database, Server, Palette } from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Handle mouse movement for cursor effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Handle scroll to sections
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  // Track active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-stack e-commerce solution with payment integration, inventory management, and comprehensive admin dashboard with real-time analytics.",
      tech: ["Next.js", "Node.js", "PostgreSQL", "Stripe", "Redis"],
      github: "https://github.com/hitesh/ecommerce-platform",
      demo: "https://ecommerce-demo.vercel.app",
      image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=800",
      stats: { stars: 342, forks: 89, commits: 156 }
    },
    {
      title: "Task Management System",
      description: "Collaborative project management platform with real-time updates, team collaboration tools, and advanced progress tracking capabilities.",
      tech: ["React", "Express", "Prisma", "Socket.io", "AWS"],
      github: "https://github.com/hitesh/task-manager",
      demo: "https://taskmanager-demo.vercel.app",
      image: "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800",
      stats: { stars: 198, forks: 45, commits: 203 }
    },
    {
      title: "Social Media Dashboard",
      description: "Advanced analytics dashboard for social media management with data visualization, automated reporting, and multi-platform integration.",
      tech: ["Next.js", "TypeScript", "Chart.js", "MongoDB", "Docker"],
      github: "https://github.com/hitesh/social-dashboard",
      demo: "https://social-dashboard-demo.vercel.app",
      image: "https://images.pexels.com/photos/265087/pexels-photo-265087.jpeg?auto=compress&cs=tinysrgb&w=800",
      stats: { stars: 456, forks: 112, commits: 298 }
    },
    {
      title: "Real Estate Platform",
      description: "Comprehensive property listing platform with advanced search filters, virtual tours, mortgage calculator, and agent management system.",
      tech: ["React", "Node.js", "PostgreSQL", "AWS", "Mapbox"],
      github: "https://github.com/hitesh/real-estate",
      demo: "https://realestate-demo.vercel.app",
      image: "https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800",
      stats: { stars: 287, forks: 67, commits: 189 }
    },
  ];

  const skills = {
    Frontend: {
      icon: Palette,
      items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5/CSS3"]
    },
    Backend: {
      icon: Server,
      items: ["Node.js", "Express", "REST APIs", "Websockets", "Authentication" ]
    },
    Database: {
      icon: Database,
      items: ["PostgreSQL", "MongoDB", "Prisma", "Firebase"]
    },
    Tools: {
      icon: Code,
      items: ["Git", "Docker", "Vercel", "Figma"]
    }
  };

  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/HiteshCodesl",
      icon: Github,
      handle: "HiteshCodesl"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/hitesh-navare-5b255627b/",
      icon: Linkedin,
      handle: "in/hitesh"
    },
    {
      name: "Twitter",
      url: "https://x.com/hitesh_navare",
      icon: Twitter,
      handle: "@hitesh_navare"
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      {/* Animated Background Grid */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none">
        <div 
          className="absolute inset-0 bg-grid-pattern"
          style={{
            transform: `translate(${mousePosition.x * 0.01}px, ${mousePosition.y * 0.01}px)`
          }}
        />
      </div>

      {/* Custom Cursor */}
      <div 
        className="fixed w-4 h-4 bg-white rounded-full pointer-events-none z-50 mix-blend-difference transition-transform duration-150 ease-out"
        style={{
          left: mousePosition.x - 8,
          top: mousePosition.y - 8,
          transform: 'scale(1)'
        }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-black/90 backdrop-blur-xl border-b border-white/10 z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-extends items-center h-20">
          
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-12">
              {['home', 'about', 'projects', 'skills', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize transition-all duration-300 relative group text-lg font-medium ${
                    activeSection === section
                      ? 'text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {section}
                  <span className={`absolute -bottom-2 left-0 h-0.5 bg-white transition-all duration-300 ${
                    activeSection === section ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-300"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-6 border-t border-white/10 animate-fadeIn">
              {['home', 'about', 'projects', 'skills', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block w-full text-left py-3 capitalize text-lg text-gray-300 hover:text-white transition-colors duration-300"
                >
                  {section}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-10 min-h-screen flex items-center relative bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
          <div className="max-w-5xl">
            <div className="text-reveal mb-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-8 leading-[0.9] tracking-tight">
                <span className="block">Hi, I'm Hitesh 👋</span>
                <span className="block text-white">Full Stack Developer</span>
              </h1>
            </div>
            
            <p className="text-xl sm:text-2xl text-gray-300 mb-6 leading-relaxed max-w-4xl font-light">
              I build scalable full-stack applications using React, Node.js, Prisma, and PostgreSQL. 
              Passionate about creating exceptional digital experiences that solve real-world problems.
            </p>

            <div className="flex flex-wrap gap-4 mb-16">
              <button
                onClick={() => scrollToSection('projects')}
                className="group flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-white text-black hover:bg-gray-100 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover-lift text-sm sm:text-base"
              >
                View Projects
                <ChevronDown size={18} className="group-hover:translate-y-1 transition-transform duration-300" />
              </button>
              <button className="flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 border-2 border-white/20 hover:border-white/40 rounded-xl font-semibold hover:bg-white/5 transition-all duration-300 text-sm sm:text-base magnetic">
                <Download size={18} />
                Download Resume
              </button>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 max-w-xl">
              {socialLinks.map((social, index) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group glass rounded-2xl p-4 hover:bg-white/10 transition-all duration-300 hover-lift"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center gap-4 mb-3">
                    <social.icon size={28} className="text-white" />
                    <div>
                      <div className="font-semibold text-lg">{social.name}</div>
                      <div className="text-sm text-gray-400">{social.handle}</div>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

 <section id="projects" className="py-4 bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black mb-8 tracking-tight">
              Featured <span className="text-white">Projects</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Here are some of my recent projects that showcase my skills and experience in full-stack development. 
              Each project demonstrates different aspects of modern web development.
            </p>
          </div>

          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="group glass rounded-xl overflow-hidden border border-white/10 hover:border-white/20 transition-all duration-500 hover-lift max-w-sm "
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-square overflow-hidden h-56 w-96">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold leading-tight">{project.title}</h3>
                    <div className="flex items-center gap-4 text-xs text-gray-400">
                      <div className="flex items-center gap-1">
                        <Star size={14} />
                        {project.stats.stars}
                      </div>
                      <div className="flex items-center gap-1">
                        <GitBranch size={14} />
                        {project.stats.forks}
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 mb-4 leading-relaxed text-sm line-clamp-2">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.tech.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-white/10 text-white text-xs rounded-md font-medium border border-white/20"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className="px-3 py-1 bg-white/5 text-gray-400 text-xs rounded-md font-medium border border-white/10">
                        +{project.tech.length - 3} more
                      </span>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-all duration-300 font-medium text-sm flex-1 border border-white/20 hover:border-white/30"
                    >
                      <Github size={16} />
                      Code
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-1 px-4 py-2 bg-white text-black hover:bg-gray-100 rounded-lg transition-all duration-300 font-medium text-sm flex-1"
                    >
                      <Eye size={16} />
                      Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* About Section */}
      <section id="about" className="py-32 bg-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="lg:col-span-2">
              <h2 className="text-5xl font-black mb-12 tracking-tight text-center">
                About <span className="text-white">Me</span>
              </h2>
              <div className="space-y-8 text-lg text-gray-300 leading-relaxed max-w-4xl mx-auto text-center">
                <p>
                  I'm a passionate Full Stack Developer with  experience building 
                  modern web applications. I specialize in creating scalable, user-friendly 
                  solutions that solve complex business problems and deliver exceptional user experiences.
                </p>
                <p>
                  My expertise spans across frontend frameworks like React and Next.js, 
                  backend technologies including Node.js and Express, and databases like 
                  PostgreSQL and MongoDB. I'm constantly learning new technologies and 
                  staying updated with industry best practices.
                </p>
                <p>
                  When I'm not coding, you'll find me contributing to open-source projects, 
                  writing technical articles, mentoring aspiring developers, or exploring 
                  new frameworks and tools that push the boundaries of web development.
                </p>
              </div>
            </div>
          </div>

          {/* Full Width Moving Skills Lines */}
          <div className="mt-20">
            <h3 className="text-2xl font-bold mb-8 text-center">Technologies</h3>
            
            <div className="w-full">
              {/* First Line - Moving Right (Clockwise) */}
              <div className="relative overflow-hidden py-4 mb-8 border-t border-b border-white/10">
                <div className="flex animate-scroll-right whitespace-nowrap">
                  {['React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'React', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'].map((skill, index) => (
                    <span
                      key={index}
                      className="inline-block px-6 py-2 mx-2 bg-white text-black rounded-full font-medium text-sm whitespace-nowrap"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Second Line - Moving Left (Anticlockwise) */}
              <div className="relative overflow-hidden py-4 border-t border-b border-white/10">
                <div className="flex animate-scroll-left whitespace-nowrap">
                  {['Express', 'MongoDB', 'Docker', 'Git', 'Python',, 'REST APIs', 'Figma','GITHUB', 'Express', 'MongoDB', 'AWS', 'Docker', 'Git', , 'Python', 'REST APIs', 'MONGODB', 'EXPRESS', 'GITHUB'].map((skill, index) => (
                    <span
                      key={index}
                      className="inline-block px-6 py-2 mx-2 bg-white/10 text-white border border-white/20 rounded-full font-medium text-sm whitespace-nowrap"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

     

      {/* Skills Section */}
      <section id="skills" className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black mb-8 tracking-tight">
              Skills & <span className="text-white">Technologies</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Here are the technologies and tools I work with to bring ideas to life and create exceptional digital experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {Object.entries(skills).map(([category, { icon: Icon, items }], index) => (
              <div 
                key={category} 
                className="glass p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <Icon size={32} className="text-white" />
                  <h3 className="text-2xl font-bold">{category}</h3>
                </div>
                <div className="space-y-4">
                  {items.map((skill) => (
                    <div key={skill} className="flex items-center gap-4 group">
                      <div className="w-2 h-2 bg-white rounded-full group-hover:scale-150 transition-transform duration-300" />
                      <span className="text-gray-300 group-hover:text-white transition-colors duration-300 font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black mb-8 tracking-tight">
              Get In <span className="text-white">Touch</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
              Have a project in mind or want to collaborate? I'd love to hear from you! 
              Let's create something amazing together.
            </p>
          </div>

        
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-8 md:mb-0 text-center md:text-left">
              <div className="font-black text-3xl mb-4 tracking-tight">Hitesh</div>
              <p className="text-gray-400 text-lg">
                © 2024 Hitesh. All rights reserved.
              </p>
            </div>
            
            <div className="flex gap-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-14 h-14 glass rounded-xl flex items-center justify-center text-gray-300 hover:text-white transition-all duration-300 hover:scale-110 border border-white/20 hover:border-white/30"
                >
                  <social.icon size={24} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;