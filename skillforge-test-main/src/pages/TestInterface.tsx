import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  ChevronLeft,
  ChevronRight,
  Flag,
  Clock,
  CheckCircle2,
  Circle,
  Brain,
} from "lucide-react";

const TestInterface = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const totalQuestions = 20;
  const timeLeft = "45:30";

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-gradient-primary rounded-lg">
                <Brain className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg font-bold">Full Stack Developer Assessment</h1>
                <p className="text-sm text-muted-foreground">Aptitude Section</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 bg-destructive/10 rounded-lg">
                <Clock className="h-4 w-4 text-destructive" />
                <span className="font-mono font-semibold text-destructive">{timeLeft}</span>
              </div>
              <Button variant="outline" size="sm">
                Submit Test
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main Question Area */}
          <div className="lg:col-span-3 space-y-6">
            {/* Progress */}
            <Card className="bg-gradient-card backdrop-blur-sm border-border">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">Progress</span>
                  <span className="text-sm text-muted-foreground">
                    {currentQuestion + 1} of {totalQuestions}
                  </span>
                </div>
                <Progress value={((currentQuestion + 1) / totalQuestions) * 100} className="h-2" />
              </CardContent>
            </Card>

            {/* Question Card */}
            <Card className="bg-gradient-card backdrop-blur-sm border-border shadow-glow">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CardTitle>Question {currentQuestion + 1}</CardTitle>
                    <Badge variant="outline">Medium</Badge>
                    <Badge variant="secondary">5 marks</Badge>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Flag className="h-4 w-4 mr-2" />
                    Flag for Review
                  </Button>
                </div>
                <CardDescription>Choose the most appropriate answer</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="prose prose-invert max-w-none">
                  <p className="text-foreground">
                    What is the time complexity of the following algorithm for finding the maximum element in an unsorted array of size n?
                  </p>
                  <pre className="bg-background/50 p-4 rounded-lg overflow-x-auto">
                    <code>{`function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}`}</code>
                  </pre>
                </div>

                {/* Options */}
                <div className="space-y-3">
                  {options.map((option, index) => (
                    <button
                      key={index}
                      className="w-full p-4 text-left rounded-lg border border-border bg-background/50 hover:bg-card hover:border-primary/50 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full border-2 border-border group-hover:border-primary flex items-center justify-center transition-colors">
                          <span className="text-sm font-medium">{String.fromCharCode(65 + index)}</span>
                        </div>
                        <span className="flex-1">{option}</span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <Button
                    variant="outline"
                    onClick={() => setCurrentQuestion(Math.max(0, currentQuestion - 1))}
                    disabled={currentQuestion === 0}
                  >
                    <ChevronLeft className="h-4 w-4 mr-2" />
                    Previous
                  </Button>
                  <Button
                    className="bg-gradient-primary"
                    onClick={() => setCurrentQuestion(Math.min(totalQuestions - 1, currentQuestion + 1))}
                    disabled={currentQuestion === totalQuestions - 1}
                  >
                    Next
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Question Navigator */}
          <div className="lg:col-span-1">
            <Card className="bg-gradient-card backdrop-blur-sm border-border sticky top-24">
              <CardHeader>
                <CardTitle className="text-base">Question Navigator</CardTitle>
                <CardDescription>Click to jump to any question</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-2">
                  {Array.from({ length: totalQuestions }).map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentQuestion(index)}
                      className={`aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-all ${
                        index === currentQuestion
                          ? "bg-primary text-primary-foreground shadow-glow"
                          : index < currentQuestion
                          ? "bg-accent/20 text-accent border border-accent/50"
                          : "bg-background/50 text-muted-foreground border border-border hover:border-primary/50"
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>

                <div className="mt-6 space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-primary"></div>
                    <span className="text-muted-foreground">Current</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-accent/20 border border-accent/50"></div>
                    <span className="text-muted-foreground">Answered</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded bg-background/50 border border-border"></div>
                    <span className="text-muted-foreground">Not Visited</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

const options = [
  "O(1) - Constant time complexity",
  "O(n) - Linear time complexity",
  "O(n²) - Quadratic time complexity",
  "O(log n) - Logarithmic time complexity",
];

export default TestInterface;
