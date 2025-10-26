import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Brain, Code, Database, FileText, Users, BarChart3, Shield } from "lucide-react";
import { Link } from "react-router-dom";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl"></div>
        <div className="container mx-auto px-4 py-20 relative">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent animate-fade-in">
              Next-Gen Assessment Platform
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-in">
              Comprehensive placement testing with AI-powered evaluation across Aptitude, Coding, SQL, and Pseudocode
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
              <Button size="lg" className="bg-gradient-primary hover:shadow-glow transition-all duration-300 group" asChild>
                <Link to="/test">
                  Take Proctored Test
                  <Shield className="ml-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary hover:bg-card" asChild>
                <Link to="/auth">Login</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary hover:bg-card" asChild>
                <Link to="/admin">Admin Dashboard</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-4xl font-bold text-center mb-12">
          Four-Dimensional <span className="bg-gradient-primary bg-clip-text text-transparent">Assessment System</span>
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-6 bg-gradient-card backdrop-blur-sm border-border hover:shadow-glow transition-all duration-300 hover:scale-105 group"
            >
              <div className="mb-4 p-3 bg-primary/10 rounded-lg w-fit group-hover:bg-primary/20 transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Admin Features */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">
              Powerful <span className="bg-gradient-secondary bg-clip-text text-transparent">Admin Dashboard</span>
            </h2>
            <div className="space-y-4">
              {adminFeatures.map((feature, index) => (
                <div key={index} className="flex items-start gap-4 p-4 rounded-lg bg-card/50 hover:bg-card transition-colors">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-secondary opacity-20 blur-3xl rounded-full"></div>
            <Card className="p-8 bg-gradient-card backdrop-blur-sm border-border shadow-glow-strong relative">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
                  <span className="text-sm text-muted-foreground">Total Tests</span>
                  <span className="text-2xl font-bold text-primary">1,234</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
                  <span className="text-sm text-muted-foreground">Active Users</span>
                  <span className="text-2xl font-bold text-accent">8,567</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
                  <span className="text-sm text-muted-foreground">Avg Score</span>
                  <span className="text-2xl font-bold text-secondary">78%</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <Card className="p-12 bg-gradient-primary text-center shadow-glow-strong">
          <h2 className="text-4xl font-bold mb-4 text-primary-foreground">Ready to Transform Your Assessment Process?</h2>
          <p className="text-xl text-primary-foreground/80 mb-8">Join thousands of institutions using our platform</p>
          <Button size="lg" variant="secondary" className="bg-background text-foreground hover:bg-background/90">
            Get Started Now
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Card>
      </section>
    </div>
  );
};

const features = [
  {
    icon: <Brain className="h-8 w-8 text-primary" />,
    title: "Aptitude Tests",
    description: "Logical, analytical, and quantitative reasoning assessments"
  },
  {
    icon: <FileText className="h-8 w-8 text-secondary" />,
    title: "Pseudocode",
    description: "Algorithmic problem-solving with I/O validation"
  },
  {
    icon: <Database className="h-8 w-8 text-accent" />,
    title: "SQL Simulation",
    description: "Query-based challenges in simulated environment"
  },
  {
    icon: <Code className="h-8 w-8 text-primary" />,
    title: "Live Coding",
    description: "Real-world challenges with automated evaluation"
  }
];

const adminFeatures = [
  {
    icon: <Users className="h-5 w-5 text-primary" />,
    title: "User Management",
    description: "Comprehensive candidate and admin role management"
  },
  {
    icon: <BarChart3 className="h-5 w-5 text-accent" />,
    title: "Analytics Dashboard",
    description: "Real-time insights and performance metrics"
  },
  {
    icon: <Shield className="h-5 w-5 text-secondary" />,
    title: "AI Proctoring",
    description: "Webcam monitoring and tab-switch detection"
  },
  {
    icon: <Brain className="h-5 w-5 text-primary" />,
    title: "AI Question Generation",
    description: "Auto-generate questions using GPT integration"
  }
];

export default Index;
