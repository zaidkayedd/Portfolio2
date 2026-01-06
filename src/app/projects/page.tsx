'use client';

import { useState } from 'react';
import { portfolioData } from '@/data/portfolio';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Github, ExternalLink, Search, Filter } from 'lucide-react';

export default function Projects() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTech, setSelectedTech] = useState('all');

  // Get all unique technologies
  const allTechnologies = Array.from(
    new Set(portfolioData.projects.flatMap(project => project.technologies))
  );

  // Filter projects based on search and technology filter
  const filteredProjects = portfolioData.projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTech = selectedTech === 'all' || project.technologies.includes(selectedTech);
    return matchesSearch && matchesTech;
  });

  const featuredProjects = filteredProjects.filter(project => project.featured);
  const otherProjects = filteredProjects.filter(project => !project.featured);

  return (
    <div className="min-h-screen flex flex-col gradient-bg">
      <Navigation />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <div className="fade-in">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                My <span className="text-glow bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">Projects</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                A collection of my work showcasing my skills in web development, design, and problem-solving
              </p>
              
              {/* Search and Filter */}
              <div className="max-w-2xl mx-auto">
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                  <div className="relative flex-grow">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
                    <Input
                      placeholder="Search projects..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-card/50 border-border focus:border-violet-500"
                    />
                  </div>
                  <div className="relative">
                    <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={20} />
                    <select
                      value={selectedTech}
                      onChange={(e) => setSelectedTech(e.target.value)}
                      className="pl-10 pr-8 py-2 bg-card/50 border border-border rounded-md text-foreground focus:border-violet-500 focus:outline-none appearance-none"
                    >
                      <option value="all">All Technologies</option>
                      {allTechnologies.map(tech => (
                        <option key={tech} value={tech}>{tech}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Projects */}
        {featuredProjects.length > 0 && (
          <section className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
                Featured Projects
              </h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {featuredProjects.map((project, index) => (
                  <Card key={project.id} className={`card-glow fade-in`} style={{ animationDelay: `${index * 0.2}s` }}>
                    <CardHeader>
                      <div className="aspect-video bg-muted rounded-lg mb-4 flex items-center justify-center">
                        <div className="text-muted-foreground">
                          <div className="w-20 h-20 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-lg opacity-50"></div>
                        </div>
                      </div>
                      <CardTitle className="text-xl">{project.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground mb-6">{project.description}</p>
                      
                      <div className="mb-6">
                        <h4 className="text-sm font-medium text-foreground mb-3">Key Features:</h4>
                        <ul className="list-disc list-inside text-muted-foreground space-y-1">
                          {project.features.slice(0, 3).map((feature, i) => (
                            <li key={i}>{feature}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="mb-6">
                        <h4 className="text-sm font-medium text-foreground mb-3">Technologies Used:</h4>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <Badge key={tech} variant="secondary" className="border-glow">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex space-x-4">
                        <Button size="sm" className="glow-hover" asChild>
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink size={16} className="mr-1" /> Live Demo
                          </a>
                        </Button>
                        <Button size="sm" variant="outline" className="border-glow" asChild>
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github size={16} className="mr-1" /> Source Code
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Other Projects */}
        {otherProjects.length > 0 && (
          <section className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground mb-12 text-center">
                Other Projects
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {otherProjects.map((project, index) => (
                  <Card key={project.id} className={`card-glow fade-in`} style={{ animationDelay: `${index * 0.1}s` }}>
                    <CardContent className="p-6">
                      <div className="aspect-video bg-muted rounded-lg mb-4 flex items-center justify-center">
                        <div className="text-muted-foreground">
                          <div className="w-16 h-16 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-lg opacity-50"></div>
                        </div>
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">{project.title}</h3>
                      <p className="text-muted-foreground mb-4 line-clamp-3">{project.description}</p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 3).map((tech) => (
                          <Badge key={tech} variant="outline" className="text-xs border-glow">
                            {tech}
                          </Badge>
                        ))}
                        {project.technologies.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{project.technologies.length - 3} more
                          </Badge>
                        )}
                      </div>

                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="border-glow flex-1" asChild>
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink size={14} className="mr-1" /> Live
                          </a>
                        </Button>
                        <Button size="sm" variant="outline" className="border-glow flex-1" asChild>
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                            <Github size={14} className="mr-1" /> Code
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <section className="py-20 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto text-center">
              <div className="fade-in">
                <h3 className="text-2xl font-semibold text-foreground mb-4">
                  No projects found
                </h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your search or filter criteria
                </p>
                <Button 
                  variant="outline" 
                  className="border-glow"
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedTech('all');
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            </div>
          </section>
        )}

        {/* Stats Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Card className="card-glow">
              <CardContent className="p-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                  <div>
                    <h3 className="text-3xl font-bold text-violet-400 mb-2">
                      {portfolioData.projects.length}
                    </h3>
                    <p className="text-muted-foreground">Total Projects</p>
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-violet-400 mb-2">
                      {allTechnologies.length}
                    </h3>
                    <p className="text-muted-foreground">Technologies</p>
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-violet-400 mb-2">
                      {featuredProjects.length}
                    </h3>
                    <p className="text-muted-foreground">Featured</p>
                  </div>
                  <div>
                    <h3 className="text-3xl font-bold text-violet-400 mb-2">
                      {portfolioData.experience.length}
                    </h3>
                    <p className="text-muted-foreground">Years Experience</p>
                  </div>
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