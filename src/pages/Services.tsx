import Layout from "@/components/Layout";
import ServiceCard from "@/components/ServiceCard";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  Globe,
  Smartphone,
  Code,
  Search,
  TrendingUp,
  Share2,
  Cloud,
  Server,
  Database,
  Shield,
  Lock,
  Eye,
  Users,
  Lightbulb,
  HeadphonesIcon,
  ArrowRight,
} from "lucide-react";

const Services = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location]);

  const services = [
    {
      id: "web-development",
      category: "Web & App Development",
      icon: Globe,
      title: "Custom Web Development",
      description: "Build powerful, scalable web applications tailored to your business needs",
      features: [
        "Responsive design for all devices",
        "Progressive Web Apps (PWA)",
        "E-commerce solutions",
        "Content Management Systems",
        "API development and integration",
      ],
    },
    {
      id: "mobile-development",
      category: "Web & App Development",
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android",
      features: [
        "Native iOS and Android apps",
        "Cross-platform development",
        "App store optimization",
        "Push notifications",
        "Offline functionality",
      ],
    },
    {
      id: "enterprise-solutions",
      category: "Web & App Development",
      icon: Code,
      title: "Enterprise Solutions",
      description: "Large-scale applications designed for enterprise-level operations",
      features: [
        "Custom ERP systems",
        "Business process automation",
        "Legacy system modernization",
        "Microservices architecture",
        "System integration",
      ],
    },
    {
      id: "seo",
      category: "Digital Marketing",
      icon: Search,
      title: "SEO Optimization",
      description: "Improve your search engine rankings and organic traffic",
      features: [
        "Technical SEO audit",
        "On-page optimization",
        "Link building strategies",
        "Local SEO",
        "SEO reporting and analytics",
      ],
    },
    {
      id: "ppc",
      category: "Digital Marketing",
      icon: TrendingUp,
      title: "PPC Campaigns",
      description: "Targeted pay-per-click advertising for immediate results",
      features: [
        "Google Ads management",
        "Social media advertising",
        "Retargeting campaigns",
        "A/B testing",
        "ROI optimization",
      ],
    },
    {
      id: "social-media",
      category: "Digital Marketing",
      icon: Share2,
      title: "Social Media Marketing",
      description: "Build your brand presence across social media platforms",
      features: [
        "Content strategy",
        "Community management",
        "Influencer partnerships",
        "Social media analytics",
        "Brand reputation management",
      ],
    },
    {
      id: "cloud-migration",
      category: "Cloud Solutions",
      icon: Cloud,
      title: "Cloud Migration",
      description: "Seamlessly migrate your infrastructure to the cloud",
      features: [
        "AWS, Azure, Google Cloud",
        "Migration strategy planning",
        "Data migration",
        "Application modernization",
        "Hybrid cloud solutions",
      ],
    },
    {
      id: "cloud-hosting",
      category: "Cloud Solutions",
      icon: Server,
      title: "Cloud Hosting & Management",
      description: "Reliable, scalable cloud hosting with 24/7 management",
      features: [
        "Managed cloud services",
        "Auto-scaling infrastructure",
        "Load balancing",
        "Disaster recovery",
        "Performance optimization",
      ],
    },
    {
      id: "cloud-storage",
      category: "Cloud Solutions",
      icon: Database,
      title: "Cloud Storage Solutions",
      description: "Secure, scalable storage solutions for your data",
      features: [
        "Backup and recovery",
        "Data archiving",
        "Content delivery networks",
        "Database management",
        "Data analytics platforms",
      ],
    },
    {
      id: "security-assessment",
      category: "Cybersecurity",
      icon: Shield,
      title: "Security Assessment",
      description: "Comprehensive security audits and vulnerability assessments",
      features: [
        "Penetration testing",
        "Vulnerability scanning",
        "Security audit reports",
        "Compliance assessment",
        "Risk analysis",
      ],
    },
    {
      id: "data-protection",
      category: "Cybersecurity",
      icon: Lock,
      title: "Data Protection",
      description: "Advanced solutions to protect your sensitive data",
      features: [
        "Encryption services",
        "Access control systems",
        "Data loss prevention",
        "GDPR compliance",
        "Identity management",
      ],
    },
    {
      id: "threat-monitoring",
      category: "Cybersecurity",
      icon: Eye,
      title: "Threat Monitoring",
      description: "24/7 monitoring and incident response services",
      features: [
        "Real-time threat detection",
        "Security incident response",
        "Log management",
        "SIEM implementation",
        "Threat intelligence",
      ],
    },
    {
      id: "it-strategy",
      category: "IT Consulting",
      icon: Lightbulb,
      title: "IT Strategy Consulting",
      description: "Align technology with your business objectives",
      features: [
        "Digital transformation planning",
        "Technology roadmap",
        "IT governance",
        "Cost optimization",
        "Vendor management",
      ],
    },
    {
      id: "managed-services",
      category: "IT Consulting",
      icon: HeadphonesIcon,
      title: "Managed IT Support",
      description: "Complete IT support and maintenance services",
      features: [
        "24/7 help desk support",
        "Network management",
        "System monitoring",
        "Software updates",
        "IT documentation",
      ],
    },
    {
      id: "system-integration",
      category: "IT Consulting",
      icon: Users,
      title: "System Integration",
      description: "Integrate disparate systems for seamless operations",
      features: [
        "API integration",
        "Data synchronization",
        "Workflow automation",
        "Third-party integrations",
        "Custom connectors",
      ],
    },
  ];

  const categories = [
    "Web & App Development",
    "Digital Marketing",
    "Cloud Solutions",
    "Cybersecurity",
    "IT Consulting",
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-light to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
            <p className="text-xl text-muted-foreground">
              Comprehensive IT solutions to accelerate your digital transformation
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {categories.map((category) => (
            <div
              key={category}
              id={category.toLowerCase().replace(/ & | /g, "-")}
              className="mb-16"
            >
              <h2 className="text-3xl font-bold mb-8 text-center">{category}</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services
                  .filter((service) => service.category === category)
                  .map((service) => (
                    <div key={service.id} id={service.id}>
                      <ServiceCard
                        icon={service.icon}
                        title={service.title}
                        description={service.description}
                        features={service.features}
                      />
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Let's discuss how our services can help transform your business
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="glass" size="lg" asChild>
              <Link to="/contact">
                Request a Quote <ArrowRight className="ml-2" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10"
              asChild
            >
              <Link to="/case-studies">View Our Work</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Services;