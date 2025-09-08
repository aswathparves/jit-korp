import Layout from "@/components/Layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  MapPin,
  Clock,
  DollarSign,
  Briefcase,
  Heart,
  Home,
  GraduationCap,
  Zap,
  Coffee,
  Users,
  ArrowRight,
} from "lucide-react";

const Careers = () => {
  const jobOpenings = [
    {
      title: "Senior Full Stack Developer",
      department: "Engineering",
      location: "San Francisco, CA",
      type: "Full-time",
      experience: "5+ years",
      salary: "$120k - $160k",
      description:
        "We're looking for an experienced full-stack developer to join our engineering team and work on cutting-edge web applications.",
      requirements: [
        "5+ years of experience with React and Node.js",
        "Strong understanding of cloud platforms (AWS/Azure)",
        "Experience with microservices architecture",
        "Excellent problem-solving skills",
      ],
    },
    {
      title: "Cloud Solutions Architect",
      department: "Cloud Services",
      location: "Remote",
      type: "Full-time",
      experience: "7+ years",
      salary: "$140k - $180k",
      description:
        "Lead the design and implementation of cloud solutions for enterprise clients across various industries.",
      requirements: [
        "AWS/Azure/GCP certifications",
        "Experience with enterprise cloud migrations",
        "Strong knowledge of DevOps practices",
        "Excellent client communication skills",
      ],
    },
    {
      title: "Digital Marketing Manager",
      department: "Marketing",
      location: "New York, NY",
      type: "Full-time",
      experience: "4+ years",
      salary: "$80k - $110k",
      description:
        "Drive our digital marketing strategies and help clients achieve their growth objectives through innovative campaigns.",
      requirements: [
        "Proven track record in digital marketing",
        "Experience with SEO, SEM, and social media",
        "Strong analytical and reporting skills",
        "Team leadership experience",
      ],
    },
    {
      title: "Cybersecurity Analyst",
      department: "Security",
      location: "Austin, TX",
      type: "Full-time",
      experience: "3+ years",
      salary: "$90k - $120k",
      description:
        "Join our security team to protect client infrastructure and data from emerging cyber threats.",
      requirements: [
        "Security certifications (CISSP, CEH preferred)",
        "Experience with penetration testing",
        "Knowledge of compliance frameworks",
        "Strong attention to detail",
      ],
    },
    {
      title: "Junior Frontend Developer",
      department: "Engineering",
      location: "Remote",
      type: "Full-time",
      experience: "1-2 years",
      salary: "$60k - $80k",
      description:
        "Great opportunity for a junior developer to grow with our team and work on exciting projects.",
      requirements: [
        "1+ years of experience with React",
        "Good understanding of HTML, CSS, JavaScript",
        "Eagerness to learn and grow",
        "Team player attitude",
      ],
    },
    {
      title: "IT Support Specialist",
      department: "Support",
      location: "Chicago, IL",
      type: "Full-time",
      experience: "2+ years",
      salary: "$50k - $70k",
      description:
        "Provide technical support to our clients and ensure smooth operation of their IT infrastructure.",
      requirements: [
        "Experience in IT support",
        "Knowledge of Windows and Linux systems",
        "Excellent communication skills",
        "Problem-solving mindset",
      ],
    },
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Health & Wellness",
      description: "Comprehensive health, dental, and vision insurance for you and your family",
    },
    {
      icon: Home,
      title: "Flexible Work",
      description: "Remote work options and flexible schedules to maintain work-life balance",
    },
    {
      icon: GraduationCap,
      title: "Learning & Development",
      description: "Annual learning budget, certifications, and conference attendance",
    },
    {
      icon: DollarSign,
      title: "Competitive Compensation",
      description: "Market-leading salaries with performance bonuses and equity options",
    },
    {
      icon: Coffee,
      title: "Perks & Culture",
      description: "Team events, game nights, free snacks, and modern office spaces",
    },
    {
      icon: Zap,
      title: "Career Growth",
      description: "Clear career paths with mentorship and leadership opportunities",
    },
  ];

  const values = [
    "Innovation First",
    "Client Success",
    "Team Collaboration",
    "Continuous Learning",
    "Work-Life Balance",
    "Diversity & Inclusion",
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-light to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Join Our Team</h1>
            <p className="text-xl text-muted-foreground mb-8">
              Build your career with JIT Korp and help shape the future of technology
            </p>
            <Button variant="hero" size="lg" asChild>
              <Link to="#openings">
                View Open Positions <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why JIT Korp?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We're more than just a workplace - we're a community of innovators passionate about technology
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <benefit.icon className="h-10 w-10 text-primary mb-3" />
                  <CardTitle className="text-lg">{benefit.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Culture */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Culture</h2>
              <p className="text-muted-foreground mb-6">
                At JIT Korp, we foster an environment where creativity thrives, innovation is
                encouraged, and every team member's voice is heard. We believe in building not
                just great products, but also great careers.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Users className="h-5 w-5 text-primary mr-3" />
                  <span>Collaborative and inclusive team environment</span>
                </div>
                <div className="flex items-center">
                  <Zap className="h-5 w-5 text-primary mr-3" />
                  <span>Fast-paced and exciting projects</span>
                </div>
                <div className="flex items-center">
                  <GraduationCap className="h-5 w-5 text-primary mr-3" />
                  <span>Continuous learning and development</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {values.map((value, index) => (
                <Card key={index} className="p-6 text-center hover:shadow-md transition-shadow">
                  <div className="text-primary font-semibold">{value}</div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Job Openings */}
      <section id="openings" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Open Positions</h2>
            <p className="text-xl text-muted-foreground">
              Find your perfect role and start your journey with us
            </p>
          </div>
          <div className="space-y-6 max-w-5xl mx-auto">
            {jobOpenings.map((job, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl mb-2">{job.title}</CardTitle>
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="secondary">{job.department}</Badge>
                        <Badge variant="outline">{job.type}</Badge>
                      </div>
                    </div>
                    <Button variant="hero" asChild>
                      <Link to="/contact">Apply Now</Link>
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">{job.description}</CardDescription>
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center text-sm">
                      <MapPin className="h-4 w-4 text-primary mr-2" />
                      <span className="text-muted-foreground">{job.location}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <Briefcase className="h-4 w-4 text-primary mr-2" />
                      <span className="text-muted-foreground">{job.experience}</span>
                    </div>
                    <div className="flex items-center text-sm">
                      <DollarSign className="h-4 w-4 text-primary mr-2" />
                      <span className="text-muted-foreground">{job.salary}</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Requirements:</h4>
                    <ul className="space-y-1">
                      {job.requirements.map((req, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-start">
                          <span className="text-primary mr-2">•</span>
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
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
            Don't See Your Perfect Role?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            We're always looking for talented individuals. Send us your resume and we'll keep you in mind for future opportunities
          </p>
          <Button variant="glass" size="lg" asChild>
            <Link to="/contact">
              Send Your Resume <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Careers;