'use client';

import { portfolioData } from '@/data/portfolio';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Calendar, MapPin, Award, BookOpen, Users, Code } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col gradient-bg">
      <Navigation />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <div className="fade-in">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                About <span className="text-glow bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">Me</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                {portfolioData.about.bio}
              </p>
            </div>
          </div>
        </section>

        {/* Personal Info */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="slide-in-left">
                <Card className="card-glow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Users className="text-violet-500" size={24} />
                      Personal Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">Name</h4>
                        <p className="text-foreground">{portfolioData.personal.name}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">Title</h4>
                        <p className="text-foreground">{portfolioData.personal.title}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">Email</h4>
                        <p className="text-foreground">{portfolioData.personal.email}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">Phone</h4>
                        <p className="text-foreground">{portfolioData.personal.phone}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">Location</h4>
                        <p className="text-foreground">{portfolioData.personal.location}</p>
                      </div>
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">Languages</h4>
                        <p className="text-foreground">{portfolioData.personal.languages.join(', ')}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="slide-in-right">
                <Card className="card-glow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BookOpen className="text-violet-500" size={24} />
                      My Story
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-6">
                      {portfolioData.about.story}
                    </p>
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-3">Interests & Passions</h4>
                      <div className="flex flex-wrap gap-2">
                        {portfolioData.about.interests.map((interest) => (
                          <Badge key={interest} variant="secondary" className="border-glow">
                            {interest}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Technical Skills
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                My expertise spans across frontend, backend, and various tools & technologies
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {portfolioData.skills.categories.map((category, index) => (
                <Card key={category.name} className={`card-glow fade-in`} style={{ animationDelay: `${index * 0.2}s` }}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Code className="text-violet-500" size={20} />
                      {category.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {category.items.map((skill) => (
                      <div key={skill.name}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-foreground">{skill.name}</span>
                          <span className="text-sm text-muted-foreground">{skill.level}%</span>
                        </div>
                        <Progress 
                          value={skill.level} 
                          className="h-2"
                          style={{
                            background: 'rgba(139, 92, 246, 0.1)',
                          }}
                        />
                      </div>
                    ))}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Work Experience
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                My professional journey and career milestones
              </p>
            </div>

            <div className="space-y-8">
              {portfolioData.experience.map((exp, index) => (
                <Card key={exp.id} className={`card-glow fade-in`} style={{ animationDelay: `${index * 0.2}s` }}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">{exp.position}</h3>
                        <p className="text-violet-400 font-medium">{exp.company}</p>
                      </div>
                      <div className="flex flex-col md:items-end text-muted-foreground mt-2 md:mt-0">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} />
                          <span>{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={16} />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-4">{exp.description}</p>
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-foreground mb-2">Key Achievements:</h4>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        {exp.achievements.map((achievement, i) => (
                          <li key={i}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="border-glow">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Education
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                My academic background and qualifications
              </p>
            </div>

            <div className="space-y-8">
              {portfolioData.education.map((edu, index) => (
                <Card key={edu.id} className={`card-glow fade-in`} style={{ animationDelay: `${index * 0.2}s` }}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground">{edu.degree}</h3>
                        <p className="text-violet-400 font-medium">{edu.institution}</p>
                      </div>
                      <div className="flex flex-col md:items-end text-muted-foreground mt-2 md:mt-0">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} />
                          <span>{edu.period}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={16} />
                          <span>{edu.location}</span>
                        </div>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-4">{edu.description}</p>
                    <div>
                      <h4 className="text-sm font-medium text-foreground mb-2">Achievements:</h4>
                      <ul className="list-disc list-inside text-muted-foreground space-y-1">
                        {edu.achievements.map((achievement, i) => (
                          <li key={i}>{achievement}</li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}