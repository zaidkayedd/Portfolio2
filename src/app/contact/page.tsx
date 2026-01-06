'use client';

import { useState } from 'react';
import { portfolioData } from '@/data/portfolio';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Twitter, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  return (
    <div className="min-h-screen flex flex-col gradient-bg">
      <Navigation />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto text-center">
            <div className="fade-in">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
                Get In <span className="text-glow bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">Touch</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                {portfolioData.contact.description}
              </p>
            </div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <div className="slide-in-left">
                <Card className="card-glow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageCircle className="text-violet-500" size={24} />
                      Send Me a Message
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <Label htmlFor="name">{portfolioData.contact.form.name}</Label>
                        <Input
                          id="name"
                          name="name"
                          type="text"
                          value={formData.name}
                          onChange={handleInputChange}
                          required
                          className="bg-card/50 border-border focus:border-violet-500"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="email">{portfolioData.contact.form.email}</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="bg-card/50 border-border focus:border-violet-500"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="subject">{portfolioData.contact.form.subject}</Label>
                        <Input
                          id="subject"
                          name="subject"
                          type="text"
                          value={formData.subject}
                          onChange={handleInputChange}
                          required
                          className="bg-card/50 border-border focus:border-violet-500"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="message">{portfolioData.contact.form.message}</Label>
                        <Textarea
                          id="message"
                          name="message"
                          rows={5}
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                          className="bg-card/50 border-border focus:border-violet-500 resize-none"
                        />
                      </div>
                      
                      <Button 
                        type="submit" 
                        className="w-full glow-hover"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>Sending...</>
                        ) : (
                          <>
                            <Send size={20} className="mr-2" />
                            {portfolioData.contact.form.submit}
                          </>
                        )}
                      </Button>
                      
                      {submitStatus === 'success' && (
                        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg text-green-400 text-center">
                          Message sent successfully! I'll get back to you soon.
                        </div>
                      )}
                      
                      {submitStatus === 'error' && (
                        <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-center">
                          Failed to send message. Please try again.
                        </div>
                      )}
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Contact Information */}
              <div className="slide-in-right space-y-8">
                {/* Contact Details */}
                <Card className="card-glow">
                  <CardHeader>
                    <CardTitle>Contact Information</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Mail className="text-violet-500" size={20} />
                      <div>
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p className="text-foreground">{portfolioData.personal.email}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Phone className="text-violet-500" size={20} />
                      <div>
                        <p className="text-sm text-muted-foreground">Phone</p>
                        <p className="text-foreground">{portfolioData.personal.phone}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <MapPin className="text-violet-500" size={20} />
                      <div>
                        <p className="text-sm text-muted-foreground">Location</p>
                        <p className="text-foreground">{portfolioData.personal.location}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Social Links */}
                <Card className="card-glow">
                  <CardHeader>
                    <CardTitle>Connect With Me</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-6">
                      Feel free to connect with me on social media platforms
                    </p>
                    <div className="grid grid-cols-2 gap-4">
                      <Button variant="outline" className="border-glow" asChild>
                        <a 
                          href={portfolioData.social.github} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center justify-center"
                        >
                          <Github size={20} className="mr-2" /> GitHub
                        </a>
                      </Button>
                      <Button variant="outline" className="border-glow" asChild>
                        <a 
                          href={portfolioData.social.linkedin} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center justify-center"
                        >
                          <Linkedin size={20} className="mr-2" /> LinkedIn
                        </a>
                      </Button>
                      <Button variant="outline" className="border-glow" asChild>
                        <a 
                          href={portfolioData.social.twitter} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="flex items-center justify-center"
                        >
                          <Twitter size={20} className="mr-2" /> Twitter
                        </a>
                      </Button>
                      <Button variant="outline" className="border-glow" asChild>
                        <a 
                          href={`mailto:${portfolioData.personal.email}`}
                          className="flex items-center justify-center"
                        >
                          <Mail size={20} className="mr-2" /> Email
                        </a>
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Availability */}
                <Card className="card-glow">
                  <CardHeader>
                    <CardTitle>Availability</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-foreground">
                      {portfolioData.contact.availability}
                    </p>
                    <p className="text-muted-foreground mt-2">
                      I'm always interested in hearing about new opportunities and exciting projects. 
                      Whether you have a question, a project proposal, or just want to say hello, 
                      don't hesitate to reach out!
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="py-20 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <Card className="card-glow">
              <CardContent className="p-12">
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-foreground mb-4">
                    Let's Create Something Amazing Together
                  </h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
                    I'm passionate about building innovative solutions and would love to discuss how I can help bring your ideas to life.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button size="lg" className="glow-hover" asChild>
                      <a href={`mailto:${portfolioData.personal.email}`}>
                        <Mail size={20} className="mr-2" /> Send Email
                      </a>
                    </Button>
                    <Button size="lg" variant="outline" className="border-glow" asChild>
                      <a href={portfolioData.social.linkedin} target="_blank" rel="noopener noreferrer">
                        <Linkedin size={20} className="mr-2" /> LinkedIn
                      </a>
                    </Button>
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