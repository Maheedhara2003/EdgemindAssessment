// Proctoring UI Components - Video Preview, Warnings, Status Indicators

import { useEffect, useRef, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  AlertTriangle,
  Eye,
  Users,
  Volume2,
  Maximize,
  Shield,
} from 'lucide-react';
import type { ProctoringEvent } from '@/lib/proctoring';

interface VideoPreviewProps {
  stream: MediaStream | null;
  isActive: boolean;
}

export const VideoPreview = ({ stream, isActive }: VideoPreviewProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2">
          {isActive ? (
            <>
              <Video className="h-4 w-4 text-green-500" />
              Camera Active
            </>
          ) : (
            <>
              <VideoOff className="h-4 w-4 text-gray-400" />
              Camera Inactive
            </>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden">
          {stream ? (
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover mirror"
              style={{ transform: 'scaleX(-1)' }}
            />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400">
              <VideoOff className="h-12 w-12" />
            </div>
          )}
          {isActive && (
            <div className="absolute top-2 right-2">
              <div className="flex items-center gap-1 bg-red-500 text-white px-2 py-1 rounded-full text-xs">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                REC
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

interface ProctoringStatusProps {
  isActive: boolean;
  tabSwitchCount: number;
  faceDetected: boolean;
  multipleFaces: boolean;
  audioEnabled: boolean;
}

export const ProctoringStatus = ({
  isActive,
  tabSwitchCount,
  faceDetected,
  multipleFaces,
  audioEnabled,
}: ProctoringStatusProps) => {
  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-sm flex items-center gap-2">
          <Shield className="h-4 w-4" />
          Proctoring Status
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground flex items-center gap-2">
            <Eye className="h-4 w-4" />
            Face Detection
          </span>
          <Badge variant={faceDetected ? 'default' : 'destructive'}>
            {faceDetected ? 'Detected' : 'Not Detected'}
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground flex items-center gap-2">
            <Users className="h-4 w-4" />
            Multiple Faces
          </span>
          <Badge variant={multipleFaces ? 'destructive' : 'default'}>
            {multipleFaces ? 'Detected' : 'None'}
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground flex items-center gap-2">
            <Volume2 className="h-4 w-4" />
            Audio Monitoring
          </span>
          <Badge variant={audioEnabled ? 'default' : 'secondary'}>
            {audioEnabled ? 'Active' : 'Inactive'}
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground flex items-center gap-2">
            <Maximize className="h-4 w-4" />
            Tab Switches
          </span>
          <Badge variant={tabSwitchCount > 0 ? 'destructive' : 'default'}>
            {tabSwitchCount}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

interface ProctoringWarningProps {
  event: ProctoringEvent | null;
  onDismiss: () => void;
}

export const ProctoringWarning = ({ event, onDismiss }: ProctoringWarningProps) => {
  if (!event) return null;

  const getWarningMessage = (event: ProctoringEvent): string => {
    switch (event.type) {
      case 'tab_switch':
        return 'Tab switching detected! Please stay on the test page.';
      case 'multiple_faces':
        return 'Multiple faces detected! Only one person should be visible.';
      case 'no_face':
        return 'No face detected! Please ensure your face is visible to the camera.';
      case 'suspicious_sound':
        return 'Suspicious sound detected! Please maintain silence during the test.';
      case 'tab_close_attempt':
        return 'Warning! Attempting to close the test tab is not allowed.';
      case 'fullscreen_exit':
        return 'Please remain in fullscreen mode during the test.';
      default:
        return 'Proctoring violation detected!';
    }
  };

  const getVariant = (severity: string) => {
    if (severity === 'high') return 'destructive';
    return 'default';
  };

  return (
    <Alert variant={getVariant(event.severity)} className="mb-4">
      <AlertTriangle className="h-4 w-4" />
      <AlertDescription className="flex items-center justify-between">
        <span>{getWarningMessage(event)}</span>
        <Button variant="ghost" size="sm" onClick={onDismiss}>
          Dismiss
        </Button>
      </AlertDescription>
    </Alert>
  );
};

interface ViolationsListProps {
  events: ProctoringEvent[];
}

export const ViolationsList = ({ events }: ViolationsListProps) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'text-red-500';
      case 'medium':
        return 'text-orange-500';
      default:
        return 'text-yellow-500';
    }
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'tab_switch':
        return <Maximize className="h-4 w-4" />;
      case 'multiple_faces':
        return <Users className="h-4 w-4" />;
      case 'no_face':
        return <Eye className="h-4 w-4" />;
      case 'suspicious_sound':
        return <Volume2 className="h-4 w-4" />;
      default:
        return <AlertTriangle className="h-4 w-4" />;
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">Violations Log</CardTitle>
      </CardHeader>
      <CardContent>
        {events.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            No violations detected
          </p>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {events.map((event, index) => (
              <div
                key={index}
                className="flex items-start gap-2 text-sm border-b pb-2 last:border-0"
              >
                <div className={getSeverityColor(event.severity)}>
                  {getEventIcon(event.type)}
                </div>
                <div className="flex-1">
                  <div className="font-medium">
                    {event.type.replace(/_/g, ' ').toUpperCase()}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {event.timestamp.toLocaleTimeString()}
                  </div>
                  {event.details && (
                    <div className="text-xs text-muted-foreground mt-1">
                      {event.details}
                    </div>
                  )}
                </div>
                <Badge variant={event.severity === 'high' ? 'destructive' : 'secondary'}>
                  {event.severity}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
