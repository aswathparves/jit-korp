import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Users, TrendingUp } from "lucide-react";

const CaseStudies = () => {
  const caseStudies = [
    {
      title: "E-Commerce Platform Transformation",
      client: "RetailMax Inc.",
      industry: "Retail",
      duration: "6 months",
      results: [
        "150% increase in conversion rate",
        "40% reduction in page load time",
        "200% increase in mobile traffic",
      ],
      description:
        "Complete redesign and development of a high-traffic e-commerce platform using modern cloud architecture.",
      technologies: ["React", "Node.js", "AWS", "MongoDB"],
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop",
    },
    {
      title: "Financial Services Digital Transformation",
      client: "SecureFinance Corp",
      industry: "Finance",
      duration: "8 months",
      results: [
        "60% reduction in processing time",
        "99.9% uptime achieved",
        "Zero security breaches",
      ],
      description:
        "Migration of legacy banking systems to cloud-native microservices architecture with enhanced security.",
      technologies: ["Java", "Spring Boot", "Azure", "PostgreSQL"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop",
    },
    {
      title: "Healthcare Data Management System",
      client: "MediCare Solutions",
      industry: "Healthcare",
      duration: "10 months",
      results: [
        "80% faster patient data retrieval",
        "HIPAA compliant system",
        "30% reduction in operational costs",
      ],
      description:
        "Development of a comprehensive patient management system with real-time data analytics and reporting.",
      technologies: ["Python", "Django", "Google Cloud", "MySQL"],
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=400&fit=crop",
    },
    {
      title: "Manufacturing IoT Integration",
      client: "TechManufacture Ltd",
      industry: "Manufacturing",
      duration: "12 months",
      results: [
        "45% increase in production efficiency",
        "Real-time monitoring of 500+ devices",
        "25% reduction in maintenance costs",
      ],
      description:
        "Implementation of IoT sensors and analytics platform for predictive maintenance and optimization.",
      technologies: ["IoT", "Python", "AWS IoT", "TimescaleDB"],
      image: "https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=800&h=400&fit=crop",
    },
    {
      title: "Education Platform Development",
      client: "EduTech Global",
      industry: "Education",
      duration: "5 months",
      results: [
        "100,000+ active users",
        "95% user satisfaction rate",
        "50% increase in course completion",
      ],
      description:
        "Built a scalable online learning platform with interactive features and real-time collaboration tools.",
      technologies: ["Vue.js", "Node.js", "AWS", "Redis"],
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=400&fit=crop",
    },
    {
      title: "Logistics Optimization System",
      client: "FastShip Logistics",
      industry: "Logistics",
      duration: "7 months",
      results: [
        "30% reduction in delivery times",
        "20% cost savings on routes",
        "Real-time tracking for all shipments",
      ],
      description:
        "Development of an AI-powered route optimization and tracking system for global logistics operations.",
      technologies: ["React", "Python", "Machine Learning", "PostgreSQL"],
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=400&fit=crop",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-light to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Case Studies</h1>
            <p className="text-xl text-muted-foreground">
              Discover how we've helped businesses transform and grow through innovative technology solutions
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="flex justify-center mb-2">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary">85%</div>
              <div className="text-muted-foreground">Average ROI Increase</div>
            </div>
            <div>
              <div className="flex justify-center mb-2">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary">200+</div>
              <div className="text-muted-foreground">Happy Clients</div>
            </div>
            <div>
              <div className="flex justify-center mb-2">
                <Calendar className="h-8 w-8 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary">95%</div>
              <div className="text-muted-foreground">On-Time Delivery</div>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                <div
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url(${study.image})` }}
                />
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{study.industry}</Badge>
                    <span className="text-sm text-muted-foreground">{study.duration}</span>
                  </div>
                  <CardTitle className="text-xl">{study.title}</CardTitle>
                  <CardDescription className="text-sm font-medium text-primary">
                    {study.client}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{study.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold mb-2">Key Results:</h4>
                    <ul className="space-y-1">
                      {study.results.map((result, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start">
                          <span className="text-primary mr-2">•</span>
                          {result}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {study.technologies.map((tech, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <Button variant="ghost" className="w-full group">
                    Read Full Case Study
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's Create Your Success Story
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Join hundreds of satisfied clients who have transformed their business with JIT Korp
          </p>
          <Button variant="glass" size="lg" asChild>
            <Link to="/contact">
              Start Your Project <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default CaseStudies;