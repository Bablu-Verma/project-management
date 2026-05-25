import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import useAuth from "@/hooks/api/use-auth";
import {
  ArrowRight,
  CheckCircle,
  Users,
  LayoutDashboard,
  Settings,
  BarChart3,
  Shield,
  Timer,
  ExternalLink,
  Star,
  ChevronDown,
  Github,
  Twitter,
  Linkedin,
  Mail,

} from "lucide-react";

const features = [
  {
    icon: LayoutDashboard,
    title: "Project & Epic Management",
    description: "Create and manage projects with ease. Organize work into epics and track progress visually.",
  },
  {
    icon: CheckCircle,
    title: "Task Tracking",
    description: "Full CRUD operations with status (Backlog → Done), priority levels, and assignee management.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Invite members via unique workspace codes. Collaborate in real-time with your team.",
  },
  {
    icon: Shield,
    title: "Role-Based Access",
    description: "Granular permissions with Owner, Admin, and Member roles. Control who can do what.",
  },
  {
    icon: BarChart3,
    title: "Analytics Dashboard",
    description: "Get insights with workspace and project-level analytics. Track overdue and completed tasks.",
  },
  {
    icon: Settings,
    title: "Workspace Management",
    description: "Create multiple workspaces, manage settings, and keep your projects organized.",
  },
];

const howItWorks = [
  {
    step: "1",
    title: "Create Your Workspace",
    description: "Sign up and create a workspace for your team. You'll get a unique invite code to share.",
  },
  {
    step: "2",
    title: "Invite Your Team",
    description: "Share the invite code with your team members. Assign roles and permissions as needed.",
  },
  {
    step: "3",
    title: "Create Projects & Tasks",
    description: "Start creating projects, break them down into tasks, assign them, and track progress.",
  },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Project Manager",
    company: "TechCorp",
    content: "TeamSync has transformed how our team manages projects. The role-based permissions and analytics are game-changers.",
    rating: 5,
  },
  {
    name: "Alex Chen",
    role: "Software Developer",
    company: "DevStudio",
    content: "The task tracking and workspace management are incredibly intuitive. Best MERN stack project management tool I've used.",
    rating: 5,
  },
  {
    name: "Priya Patel",
    role: "Team Lead",
    company: "InnoSoft",
    content: "Inviting team members and managing permissions is seamless. The Google OAuth integration makes onboarding a breeze.",
    rating: 5,
  },
];

const faqs = [
  {
    question: "What is TeamSync?",
    answer: "TeamSync helps teams create workspaces, manage projects, assign tasks, and collaborate effectively in real-time.",
  },
  {
    question: "Is TeamSync free to use?",
    answer: "Yes! TeamSync is completely free to use. You can create unlimited workspaces, projects, and tasks. There are no paid plans or hidden charges.",
  },
  {
    question: "How do I invite team members?",
    answer: "Each workspace has a unique invite code. Share this code with your team members, and they can join your workspace instantly. You can also manage roles and permissions for each member.",
  },
  {
    question: "Can I use Google Sign-In?",
    answer: "Yes, TeamSync supports Google OAuth authentication. You can sign in with your Google account in one click, eliminating the need to remember another password.",
  },
  {
    question: "What are the available roles?",
    answer: "TeamSync has three roles: Owner (full access), Admin (can manage projects and members), and Member (view and task management). Each role has granular permissions.",
  },
  {
    question: "Is my data secure?",
    answer: "Absolutely. We use cookie-session based authentication, encrypted sessions, and MongoDB transactions for data integrity. Your data is stored securely and never shared with third parties.",
  },
];

const stats = [
  { label: "Active Users", value: "10K+" },
  { label: "Projects Managed", value: "50K+" },
  { label: "Tasks Completed", value: "1M+" },
  { label: "Teams Using", value: "5K+" },
];

function Home() {
  const { data: authData, isLoading } = useAuth();
  const user = authData?.user;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link to="/" className="flex items-center gap-2 font-bold text-xl">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <LayoutDashboard className="size-5" />
            </div>
            TeamSync
          </Link>
          <nav className="flex items-center gap-4">
            {isLoading ? null : user ? (
              <Link to={`/workspace/${user.currentWorkspace?._id}`}>
                <Button size="sm">Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link to="/sign-in">
                  <Button variant="ghost" size="sm">Sign In</Button>
                </Link>
                <Link to="/sign-up">
                  <Button size="sm">Get Started</Button>
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-primary/10" />
        <div className="container mx-auto relative px-4 md:px-6">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center rounded-full border px-4 py-1.5 text-sm font-medium mb-6 bg-muted/50">
              <Timer className="mr-2 h-4 w-4" />
              All-in-One Project Management Platform
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              Manage Your{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Projects
              </span>{" "}
              with Your Team
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10">
              TeamSync helps you create workspaces, manage projects, assign tasks, track progress, and collaborate with your team — all in one place.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              {user ? (
                <Link to={`/workspace/${user.currentWorkspace?._id}`}>
                  <Button size="lg" className="text-base h-12 px-8">
                    Go to Dashboard
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              ) : (
                <>
                  <Link to="/sign-up">
                    <Button size="lg" className="text-base h-12 px-8">
                      Get Started Free
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link to="/sign-in">
                    <Button variant="outline" size="lg" className="text-base h-12 px-8">
                      Sign In
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y bg-muted/30">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Everything You Need to Ship Faster
            </h2>
            <p className="text-lg text-muted-foreground">
              From task tracking to team analytics, TeamSync provides all the tools your team needs.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group relative rounded-xl border bg-card p-6 hover:shadow-md transition-all"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-28 bg-muted/30 border-y">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground">
              Get your team up and running in minutes.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {howItWorks.map((item) => (
              <div key={item.step} className="text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold mx-auto mb-6">
                  {item.step}
                </div>
                <h3 className="font-semibold text-xl mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Loved by Teams Everywhere
            </h2>
            <p className="text-lg text-muted-foreground">
              Hear what our users have to say about TeamSync.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((t) => (
              <div key={t.name} className="rounded-xl border bg-card p-6 flex flex-col">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1">"{t.content}"</p>
                <div className="mt-6 pt-4 border-t">
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}, {t.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">
              Got questions? We've got answers.
            </p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="group rounded-xl border bg-card [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex items-center justify-between p-5 cursor-pointer">
                  <span className="font-medium text-sm md:text-base">{faq.question}</span>
                  <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180" />
                </summary>
                <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-muted/30 border-y">
        <div className="container mx-auto px-4 md:px-6">
          <div className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-primary/10 via-background to-primary/5 p-8 md:p-16 text-center">
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Ready to Streamline Your Workflow?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join thousands of teams already using TeamSync to manage their projects effectively.
              </p>
              {user ? (
                <Link to={`/workspace/${user.currentWorkspace?._id}`}>
                  <Button size="lg" className="text-base h-12 px-10">
                    Go to Dashboard
                    <ExternalLink className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              ) : (
                <Link to="/sign-up">
                  <Button size="lg" className="text-base h-12 px-10">
                    Start Free
                    <ExternalLink className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-background">
        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <Link to="/" className="flex items-center gap-2 font-bold text-lg">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground">
                  <LayoutDashboard className="size-4" />
                </div>
                TeamSync
              </Link>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Manage projects, assign tasks, collaborate with your team, and track progress — all in one place.
              </p>
              <div className="flex items-center gap-3">
                <a href="#" className="flex h-8 w-8 items-center justify-center rounded-md border hover:bg-accent transition-colors">
                  <Github className="h-4 w-4" />
                </a>
                <a href="#" className="flex h-8 w-8 items-center justify-center rounded-md border hover:bg-accent transition-colors">
                  <Twitter className="h-4 w-4" />
                </a>
                <a href="#" className="flex h-8 w-8 items-center justify-center rounded-md border hover:bg-accent transition-colors">
                  <Linkedin className="h-4 w-4" />
                </a>
                <a href="#" className="flex h-8 w-8 items-center justify-center rounded-md border hover:bg-accent transition-colors">
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-sm mb-4">Product</h3>
              <ul className="space-y-3">
                <li><Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Home</Link></li>
                <li><Link to="/sign-up" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Get Started</Link></li>
                {user && (
                  <li><Link to={`/workspace/${user.currentWorkspace?._id}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">Dashboard</Link></li>
                )}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-sm mb-4">Company</h3>
              <ul className="space-y-3">
                <li><span className="text-sm text-muted-foreground">About</span></li>
                <li><span className="text-sm text-muted-foreground">Blog</span></li>
                <li><span className="text-sm text-muted-foreground">Careers</span></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-sm mb-4">Legal</h3>
              <ul className="space-y-3">
                <li><Link to="/terms" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Terms of Service</Link></li>
                <li><Link to="/privacy" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} TeamSync. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
