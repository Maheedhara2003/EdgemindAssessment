import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Brain,
  Code,
  Database,
  FileText,
  Plus,
  Users,
  BarChart3,
  Settings,
  TrendingUp,
  Clock,
  CheckCircle2,
} from "lucide-react";

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-gradient-primary rounded-lg">
              <Brain className="h-5 w-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold">AssessmentPro Admin</h1>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Button>
            <Button size="sm">
              <Plus className="h-4 w-4 mr-2" />
              New Test
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-gradient-card backdrop-blur-sm border-border hover:shadow-glow transition-all">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    {stat.icon}
                  </div>
                  <Badge variant={stat.trend === "up" ? "default" : "secondary"}>
                    <TrendingUp className="h-3 w-3 mr-1" />
                    {stat.change}
                  </Badge>
                </div>
                <h3 className="text-2xl font-bold mb-1">{stat.value}</h3>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Question Management */}
        <Tabs defaultValue="aptitude" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto">
            <TabsTrigger value="aptitude" className="gap-2">
              <Brain className="h-4 w-4" />
              Aptitude
            </TabsTrigger>
            <TabsTrigger value="pseudocode" className="gap-2">
              <FileText className="h-4 w-4" />
              Pseudocode
            </TabsTrigger>
            <TabsTrigger value="sql" className="gap-2">
              <Database className="h-4 w-4" />
              SQL
            </TabsTrigger>
            <TabsTrigger value="coding" className="gap-2">
              <Code className="h-4 w-4" />
              Coding
            </TabsTrigger>
          </TabsList>

          <TabsContent value="aptitude">
            <QuestionSection
              title="Aptitude Questions"
              description="Manage logical, analytical, and quantitative reasoning questions"
              icon={<Brain className="h-5 w-5 text-primary" />}
            />
          </TabsContent>

          <TabsContent value="pseudocode">
            <QuestionSection
              title="Pseudocode Questions"
              description="Manage algorithmic problem-solving questions"
              icon={<FileText className="h-5 w-5 text-secondary" />}
            />
          </TabsContent>

          <TabsContent value="sql">
            <QuestionSection
              title="SQL Questions"
              description="Manage database query-based challenges"
              icon={<Database className="h-5 w-5 text-accent" />}
            />
          </TabsContent>

          <TabsContent value="coding">
            <QuestionSection
              title="Coding Questions"
              description="Manage programming challenges with test cases"
              icon={<Code className="h-5 w-5 text-primary" />}
            />
          </TabsContent>
        </Tabs>

        {/* Recent Activity */}
        <Card className="mt-8 bg-gradient-card backdrop-blur-sm border-border">
          <CardHeader>
            <CardTitle>Recent Test Submissions</CardTitle>
            <CardDescription>Latest candidate performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentSubmissions.map((submission, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-lg bg-background/50 hover:bg-background transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-accent/10 rounded-lg">
                      <Users className="h-4 w-4 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium">{submission.name}</p>
                      <p className="text-sm text-muted-foreground">{submission.test}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-semibold text-primary">{submission.score}%</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {submission.time}
                      </p>
                    </div>
                    <Badge variant={submission.status === "Completed" ? "default" : "secondary"}>
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                      {submission.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const QuestionSection = ({ title, description, icon }: { title: string; description: string; icon: React.ReactNode }) => {
  return (
    <Card className="bg-gradient-card backdrop-blur-sm border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              {icon}
            </div>
            <div>
              <CardTitle>{title}</CardTitle>
              <CardDescription>{description}</CardDescription>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              Import CSV
            </Button>
            <Button size="sm" className="bg-gradient-primary">
              <Plus className="h-4 w-4 mr-2" />
              Add Question
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="p-4 rounded-lg bg-background/50 border border-border hover:border-primary/50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-medium">Question #{i}</h4>
                    <Badge variant="outline">Medium</Badge>
                    <Badge variant="secondary">5 marks</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    Sample question content will appear here with problem statement and relevant details...
                  </p>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button variant="ghost" size="sm">Edit</Button>
                  <Button variant="ghost" size="sm">Delete</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

const stats = [
  { icon: <Users className="h-5 w-5 text-primary" />, value: "2,543", label: "Total Candidates", change: "+12%", trend: "up" },
  { icon: <FileText className="h-5 w-5 text-accent" />, value: "48", label: "Active Tests", change: "+8%", trend: "up" },
  { icon: <BarChart3 className="h-5 w-5 text-secondary" />, value: "87%", label: "Avg Completion", change: "+3%", trend: "up" },
  { icon: <CheckCircle2 className="h-5 w-5 text-primary" />, value: "156", label: "Today's Tests", change: "+15%", trend: "up" },
];

const recentSubmissions = [
  { name: "John Doe", test: "Full Stack Developer Assessment", score: 92, time: "45 min", status: "Completed" },
  { name: "Sarah Smith", test: "Frontend Developer Test", score: 88, time: "38 min", status: "Completed" },
  { name: "Mike Johnson", test: "Backend Engineer Assessment", score: 95, time: "52 min", status: "Completed" },
  { name: "Emily Brown", test: "Data Science Aptitude", score: 78, time: "42 min", status: "Completed" },
];

export default AdminDashboard;
