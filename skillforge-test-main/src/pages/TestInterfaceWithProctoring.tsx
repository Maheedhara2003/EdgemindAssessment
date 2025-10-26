import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  ChevronLeft,
  ChevronRight,
  Flag,
  Clock,
  Brain,
  Shield,
  AlertTriangle,
} from "lucide-react";
import { ProctoringService } from "@/lib/proctoring";
import { faceDetectionService, type FaceDetectionResult } from "@/lib/faceDetection";
import {
  VideoPreview,
  ProctoringStatus,
  ProctoringWarning,
  ViolationsList,
} from "@/components/proctoring/ProctoringComponents";
import type { ProctoringEvent } from "@/lib/proctoring";

const TestInterfaceWithProctoring = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showProctoringSetup, setShowProctoringSetup] = useState(true);
  const [proctoringStarted, setProctoringStarted] = useState(false);
  const [proctoringEvents, setProctoringEvents] = useState<ProctoringEvent[]>([]);
  const [currentWarning, setCurrentWarning] = useState<ProctoringEvent | null>(null);
  const [faceDetectionResult, setFaceDetectionResult] = useState<FaceDetectionResult | null>(null);
  
  const proctoringServiceRef = useRef<ProctoringService | null>(null);
  const totalQuestions = 20;
  const [timeLeft, setTimeLeft] = useState(45 * 60); // 45 minutes in seconds

  // Initialize proctoring service
  useEffect(() => {
    proctoringServiceRef.current = new ProctoringService({
      enableVideoCapture: true,
      enableAudioCapture: true,
      enableTabSwitchDetection: true,
      enableMultiplePersonDetection: true,
      enableSoundDetection: true,
      enableFullscreenLock: true,
      captureInterval: 5000,
      audioThreshold: 50,
    });

    return () => {
      if (proctoringServiceRef.current) {
        proctoringServiceRef.current.stop();
      }
    };
  }, []);

  // Timer countdown
  useEffect(() => {
    if (!proctoringStarted) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          handleSubmitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [proctoringStarted]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const startProctoring = async () => {
    try {
      const service = proctoringServiceRef.current;
      if (!service) return;

      // Start proctoring
      await service.start();

      // Subscribe to proctoring events
      service.onEvent((event) => {
        setProctoringEvents((prev) => [...prev, event]);
        setCurrentWarning(event);

        // Auto-dismiss warning after 5 seconds for low severity
        if (event.severity === 'low') {
          setTimeout(() => setCurrentWarning(null), 5000);
        }
      });

      // Start face detection
      const videoStream = service.getVideoStream();
      if (videoStream) {
        await faceDetectionService.initialize();
        await faceDetectionService.startDetection(
          videoStream,
          (result: FaceDetectionResult) => {
            setFaceDetectionResult(result);

            // Emit face detection events
            if (!result.hasFace) {
              service.onEvent({
                type: 'no_face',
                timestamp: new Date(),
                severity: 'medium',
                details: 'No face detected in the frame',
              } as ProctoringEvent);
            } else if (result.multipleFaces) {
              service.onEvent({
                type: 'multiple_faces',
                timestamp: new Date(),
                severity: 'high',
                details: `${result.faceCount} faces detected`,
              } as ProctoringEvent);
            }
          },
          3000 // Check every 3 seconds
        );
      }

      setProctoringStarted(true);
      setShowProctoringSetup(false);
    } catch (error) {
      console.error('Failed to start proctoring:', error);
      alert('Failed to start proctoring. Please allow camera and microphone access.');
    }
  };

  const handleSubmitTest = () => {
    if (proctoringServiceRef.current) {
      proctoringServiceRef.current.stop();
    }
    faceDetectionService.stopDetection();
    
    // Save proctoring data to backend
    const violations = proctoringServiceRef.current?.getViolationsSummary() || [];
    console.log('Test submitted with violations:', violations);
    
    alert('Test submitted successfully!');
  };

  return (
    <>
      {/* Proctoring Setup Dialog */}
      <Dialog open={showProctoringSetup} onOpenChange={setShowProctoringSetup}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              Proctoring System
            </DialogTitle>
            <DialogDescription>
              This test uses an AI-powered proctoring system to ensure exam integrity.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <h4 className="font-medium text-sm">The system will monitor:</h4>
              <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                <li>Your face via webcam (single person detection)</li>
                <li>Tab switching and window focus</li>
                <li>Background noise and conversations</li>
                <li>Screen activity and fullscreen mode</li>
              </ul>
            </div>

            <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
              <div className="flex items-start gap-2">
                <AlertTriangle className="h-4 w-4 text-destructive mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-destructive">Important:</p>
                  <ul className="text-destructive/90 mt-1 space-y-1 text-xs">
                    <li>• Camera and microphone access is required</li>
                    <li>• Multiple violations may result in test termination</li>
                    <li>• Stay in fullscreen mode throughout the test</li>
                    <li>• Ensure you're alone and in a quiet environment</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => window.history.back()}>
              Cancel
            </Button>
            <Button onClick={startProctoring} className="bg-gradient-primary">
              I Agree, Start Test
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Main Test Interface */}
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
                {proctoringStarted && (
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 rounded-lg border border-green-500/20">
                    <Shield className="h-4 w-4 text-green-500 animate-pulse" />
                    <span className="text-xs font-medium text-green-500">Proctoring Active</span>
                  </div>
                )}
                <div className="flex items-center gap-2 px-4 py-2 bg-destructive/10 rounded-lg">
                  <Clock className="h-4 w-4 text-destructive" />
                  <span className="font-mono font-semibold text-destructive">{formatTime(timeLeft)}</span>
                </div>
                <Button variant="outline" size="sm" onClick={handleSubmitTest}>
                  Submit Test
                </Button>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-6">
          {/* Current Warning */}
          {currentWarning && (
            <ProctoringWarning 
              event={currentWarning} 
              onDismiss={() => setCurrentWarning(null)} 
            />
          )}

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

            {/* Right Sidebar - Proctoring & Navigation */}
            <div className="lg:col-span-1 space-y-4">
              {/* Video Preview */}
              {proctoringStarted && proctoringServiceRef.current && (
                <VideoPreview
                  stream={proctoringServiceRef.current.getVideoStream()}
                  isActive={proctoringStarted}
                />
              )}

              {/* Proctoring Status */}
              {proctoringStarted && (
                <ProctoringStatus
                  isActive={proctoringStarted}
                  tabSwitchCount={proctoringServiceRef.current?.getTabSwitchCount() || 0}
                  faceDetected={faceDetectionResult?.hasFace || false}
                  multipleFaces={faceDetectionResult?.multipleFaces || false}
                  audioEnabled={true}
                />
              )}

              {/* Question Navigator */}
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

              {/* Violations List */}
              {proctoringStarted && proctoringEvents.length > 0 && (
                <ViolationsList events={proctoringEvents} />
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

const options = [
  "O(1) - Constant time complexity",
  "O(n) - Linear time complexity",
  "O(n²) - Quadratic time complexity",
  "O(log n) - Logarithmic time complexity",
];

export default TestInterfaceWithProctoring;
