'use client';

import Link from 'next/link';
import { portfolioData } from '@/data/portfolio';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Github, ExternalLink, ArrowRight, Download, Mail, Code, Users, Award, TrendingUp, Zap, Globe, Star, Calendar, MapPin } from 'lucide-react';

export default function Home() {
  const featuredProjects = portfolioData.projects.filter(project => project.featured);
  const topSkills = portfolioData.skills.categories.flatMap(category => category.items).slice(0, 8);
  const recentExperience = portfolioData.experience[0];
  const totalProjects = portfolioData.projects.length;
  const totalTechnologies = [...new Set(portfolioData.projects.flatMap(p => p.technologies))].length;

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <Navigation />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-blue-900/20"></div>
          
          <div className="max-w-7xl mx-auto text-center relative z-10">
            <div className="fade-in">
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-600/10 border border-purple-600/30 rounded-full text-purple-400 text-sm mb-6">
                  <Zap size={16} />
                  <span>Available for freelance & full-time opportunities</span>
                </div>
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
                Hi, I'm <span className="text-purple-400">Alex Chen</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-4">
                {portfolioData.personal.title}
              </p>
              <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
                {portfolioData.personal.description}
              </p>
              
              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-3xl mx-auto">
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-1">{totalProjects}+</div>
                  <div className="text-gray-400 text-sm">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-1">{totalTechnologies}</div>
                  <div className="text-gray-400 text-sm">Technologies</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-1">{portfolioData.experience.length}+</div>
                  <div className="text-gray-400 text-sm">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-1">{portfolioData.personal.languages.length}</div>
                  <div className="text-gray-400 text-sm">Languages</div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-purple-600 hover:bg-purple-700" asChild>
                  <Link href="/projects">
                    View My Work <ArrowRight className="ml-2" size={20} />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white" asChild>
                  <Link href="/contact">
                    Get In Touch <Mail className="ml-2" size={20} />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white" asChild>
                  <Link href="/api/placeholder/resume.pdf" target="_blank">
                    <Download className="mr-2" size={20} /> Resume
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* About Preview Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="slide-in-left">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  About Me
                </h2>
                <p className="text-gray-300 mb-6">
                  {portfolioData.about.bio}
                </p>
                <p className="text-gray-400 mb-8">
                  {portfolioData.about.story}
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center space-x-3">
                    <MapPin className="text-purple-400" size={20} />
                    <span className="text-gray-300">{portfolioData.personal.location}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Globe className="text-purple-400" size={20} />
                    <span className="text-gray-300">{portfolioData.personal.languages.join(', ')}</span>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white" asChild>
                    <Link href="/about">
                      Learn More <ArrowRight className="ml-2" size={20} />
                    </Link>
                  </Button>
                  <Button variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white" asChild>
                    <Link href={portfolioData.social.github} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2" size={20} /> GitHub
                    </Link>
                  </Button>
                </div>
              </div>
              
              <div className="slide-in-right">
                <Card className="bg-gray-800 border-gray-700">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                      <Code className="text-purple-400" size={24} />
                      Core Skills
                    </h3>
                    <div className="space-y-4">
                      {portfolioData.skills.categories.slice(0, 3).map((category) => (
                        <div key={category.name}>
                          <h4 className="text-sm font-medium text-gray-400 mb-3">{category.name}</h4>
                          <div className="flex flex-wrap gap-2">
                            {category.items.slice(0, 4).map((skill) => (
                              <span 
                                key={skill.name}
                                className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm border border-purple-600/30"
                              >
                                {skill.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6 pt-6 border-t border-gray-700">
                      <h4 className="text-sm font-medium text-gray-400 mb-3">Interests</h4>
                      <div className="flex flex-wrap gap-2">
                        {portfolioData.about.interests.slice(0, 4).map((interest) => (
                              <span 
                                key={interest}
                                className="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs"
                              >
                                {interest}
                              </span>
                            ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Highlight */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Recent Experience
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                My professional journey and current role
              </p>
            </div>
            
            {recentExperience && (
              <Card className="bg-gray-800 border-gray-700 max-w-4xl mx-auto">
                <CardContent className="p-8">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2">{recentExperience.position}</h3>
                      <p className="text-purple-400 text-lg font-medium">{recentExperience.company}</p>
                    </div>
                    <div className="flex flex-col md:items-end text-gray-400 mt-4 md:mt-0">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        <span>{recentExperience.period}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        <span>{recentExperience.location}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-300 mb-6">{recentExperience.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                      <Award className="text-purple-400" size={20} />
                      Key Achievements
                    </h4>
                    <ul className="space-y-2">
                      {recentExperience.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <Star className="text-purple-400 size-4 mt-1 flex-shrink-0" />
                          <span className="text-gray-300">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {recentExperience.technologies.map((tech) => (
                      <span 
                        key={tech}
                        className="px-3 py-1 bg-purple-600/20 text-purple-400 rounded-full text-sm border border-purple-600/30"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </section>

        {/* Featured Projects */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Featured Projects
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto mb-8">
                Here are some of my recent work that showcase my skills and expertise
              </p>
              
              {/* Project Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-3xl mx-auto">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400 mb-1">{featuredProjects.length}</div>
                  <div className="text-gray-400 text-sm">Featured</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400 mb-1">{portfolioData.projects.filter(p => p.liveUrl).length}</div>
                  <div className="text-gray-400 text-sm">Live Demos</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400 mb-1">{portfolioData.projects.filter(p => p.githubUrl).length}</div>
                  <div className="text-gray-400 text-sm">Open Source</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400 mb-1">{totalTechnologies}</div>
                  <div className="text-gray-400 text-sm">Tech Stack</div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project, index) => (
                <Card key={project.id} className="bg-gray-800 border-gray-700 hover:border-purple-600/50 transition-colors">
                  <CardContent className="p-6">
                    <div className="aspect-video bg-gray-700 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden">
                      <div className="text-gray-500">
                        <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg opacity-50"></div>
                      </div>
                      {project.featured && (
                        <div className="absolute top-2 right-2 px-2 py-1 bg-purple-600 text-white text-xs rounded-full">
                          Featured
                        </div>
                      )}
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">{project.title}</h3>
                    <p className="text-gray-400 mb-4 line-clamp-3">{project.description}</p>
                    
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-400 mb-2">Key Features:</h4>
                      <ul className="space-y-1">
                        {project.features.slice(0, 2).map((feature, i) => (
                          <li key={i} className="text-gray-300 text-sm flex items-start gap-2">
                            <TrendingUp className="text-purple-400 size-3 mt-1 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span 
                          key={tech}
                          className="px-2 py-1 bg-purple-600/20 text-purple-400 rounded text-xs border border-purple-600/30"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 bg-gray-700 text-gray-400 rounded text-xs">
                          +{project.technologies.length - 3} more
                        </span>
                      )}
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white flex-1" asChild>
                        <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                          <Github size={16} className="mr-1" /> Code
                        </Link>
                      </Button>
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700 flex-1" asChild>
                        <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                          <ExternalLink size={16} className="mr-1" /> Live
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <Button variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white" asChild>
                <Link href="/projects">
                  View All Projects ({portfolioData.projects.length} total) <ArrowRight className="ml-2" size={20} />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Technologies Overview */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Technologies & Tools
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                My tech stack and tools I work with
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {portfolioData.skills.categories.map((category, index) => (
                <Card key={category.name} className="bg-gray-800 border-gray-700">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2">
                      {category.name === 'Frontend' && <Code className="text-purple-400" size={24} />}
                      {category.name === 'Backend' && <Zap className="text-purple-400" size={24} />}
                      {category.name === 'Tools & Others' && <Users className="text-purple-400" size={24} />}
                      {category.name}
                    </h3>
                    <div className="space-y-3">
                      {category.items.map((skill) => (
                        <div key={skill.name}>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-gray-300 text-sm">{skill.name}</span>
                            <span className="text-purple-400 text-sm">{skill.level}%</span>
                          </div>
                          <div className="w-full bg-gray-700 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full"
                              style={{ width: `${skill.level}%` }}
                            ></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-800/50">
          <div className="max-w-4xl mx-auto">
            <Card className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border-purple-600/30">
              <CardContent className="p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                  Let's Create Something Amazing Together
                </h2>
                <p className="text-gray-300 mb-8 max-w-2xl mx-auto">
                  {portfolioData.contact.description}
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Code size={24} className="text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">Clean Code</h3>
                    <p className="text-gray-400 text-sm">Writing maintainable, scalable code with best practices</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Zap size={24} className="text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">Performance</h3>
                    <p className="text-gray-400 text-sm">Optimizing for speed and user experience</p>
                  </div>
                  <div className="text-center">
                    <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Users size={24} className="text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-2">Collaboration</h3>
                    <p className="text-gray-400 text-sm">Working effectively with teams and clients</p>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-purple-600 hover:bg-purple-700" asChild>
                    <Link href="/contact">
                      Start a Project <Mail className="ml-2" size={20} />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" className="border-purple-600 text-purple-400 hover:bg-purple-600 hover:text-white" asChild>
                    <Link href={portfolioData.social.linkedin} target="_blank" rel="noopener noreferrer">
                      Connect on LinkedIn
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}