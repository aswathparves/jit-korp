import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Target, Eye, Gem, Users, Award, TrendingUp, ArrowRight } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Gem,
      title: "Excellence",
      description: "We strive for excellence in every project, delivering solutions that exceed expectations.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "We work closely with our clients, fostering partnerships built on trust and transparency.",
    },
    {
      icon: TrendingUp,
      title: "Innovation",
      description: "We embrace cutting-edge technologies to deliver forward-thinking solutions.",
    },
    {
      icon: Award,
      title: "Integrity",
      description: "We maintain the highest ethical standards in all our business dealings.",
    },
  ];

  const milestones = [
    { year: "2015", event: "JIT Korp Founded", description: "Started with a vision to transform businesses through technology" },
    { year: "2017", event: "100th Client", description: "Reached our first major milestone in client partnerships" },
    { year: "2019", event: "Global Expansion", description: "Expanded operations to serve clients worldwide" },
    { year: "2021", event: "Cloud Excellence Award", description: "Recognized for outstanding cloud solutions" },
    { year: "2023", event: "500+ Projects", description: "Successfully delivered over 500 projects globally" },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary-light to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About JIT Korp</h1>
            <p className="text-xl text-muted-foreground">
              Your trusted partner in digital transformation since 2015
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <Target className="h-10 w-10 text-primary mr-4" />
                <h2 className="text-2xl font-bold">Our Mission</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                To empower businesses with innovative technology solutions that drive growth,
                enhance efficiency, and create lasting competitive advantages. We are committed
                to delivering exceptional value through our expertise, dedication, and 
                customer-centric approach.
              </p>
            </Card>
            <Card className="p-8 hover:shadow-lg transition-shadow">
              <div className="flex items-center mb-4">
                <Eye className="h-10 w-10 text-primary mr-4" />
                <h2 className="text-2xl font-bold">Our Vision</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                To be the global leader in IT services and digital transformation, recognized
                for our innovation, reliability, and unwavering commitment to client success.
                We envision a future where technology seamlessly integrates with business
                strategy to unlock unprecedented opportunities.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Story</h2>
            <div className="prose prose-lg max-w-none text-muted-foreground">
              <p className="mb-6">
                Founded in 2015, JIT Korp began as a small team of passionate technologists
                with a simple goal: to help businesses navigate the complex world of digital
                transformation. What started as a modest consulting firm has grown into a
                comprehensive IT services provider serving clients across the globe.
              </p>
              <p className="mb-6">
                Over the years, we've evolved alongside technology, continuously expanding
                our expertise to meet the changing needs of our clients. From web development
                to cloud solutions, from cybersecurity to digital marketing, we've built a
                full spectrum of services designed to address every aspect of modern business
                technology.
              </p>
              <p>
                Today, with over 500 successful projects and 200+ satisfied clients, JIT Korp
                stands as a testament to the power of innovation, dedication, and genuine
                partnership. We're not just service providers; we're technology partners
                invested in your success.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                <value.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Our Journey</h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-border"></div>
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`relative flex items-center mb-8 ${
                    index % 2 === 0 ? "justify-start" : "justify-end"
                  }`}
                >
                  <div
                    className={`w-5/12 ${
                      index % 2 === 0 ? "text-right pr-8" : "text-left pl-8"
                    }`}
                  >
                    <div className="bg-card p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                      <div className="text-primary font-bold text-lg mb-2">{milestone.year}</div>
                      <h3 className="font-semibold text-lg mb-2">{milestone.event}</h3>
                      <p className="text-muted-foreground text-sm">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose JIT Korp?</h2>
            <p className="text-xl text-muted-foreground mb-12">
              We combine technical expertise with business acumen to deliver solutions that matter
            </p>
            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">8+</div>
                <p className="text-muted-foreground">Years of Excellence</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">200+</div>
                <p className="text-muted-foreground">Happy Clients</p>
              </div>
              <div>
                <div className="text-4xl font-bold text-primary mb-2">50+</div>
                <p className="text-muted-foreground">Expert Team Members</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" asChild>
                <Link to="/contact">
                  Start Your Journey <ArrowRight className="ml-2" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/case-studies">View Our Work</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;