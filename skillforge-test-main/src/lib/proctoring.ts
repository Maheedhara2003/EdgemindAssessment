// Proctoring Service - Tab Switch, Video/Audio Capture, Person Detection, Sound Detection

export interface ProctoringEvent {
  type: 'tab_switch' | 'multiple_faces' | 'no_face' | 'suspicious_sound' | 'tab_close_attempt' | 'fullscreen_exit';
  timestamp: Date;
  severity: 'low' | 'medium' | 'high';
  details?: string;
}

export interface ProctoringConfig {
  enableVideoCapture: boolean;
  enableAudioCapture: boolean;
  enableTabSwitchDetection: boolean;
  enableMultiplePersonDetection: boolean;
  enableSoundDetection: boolean;
  enableFullscreenLock: boolean;
  captureInterval: number; // milliseconds
  audioThreshold: number; // 0-255
}

export class ProctoringService {
  private config: ProctoringConfig;
  private events: ProctoringEvent[] = [];
  private videoStream: MediaStream | null = null;
  private audioContext: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private isActive: boolean = false;
  private tabSwitchCount: number = 0;
  private eventCallbacks: ((event: ProctoringEvent) => void)[] = [];
  
  constructor(config: Partial<ProctoringConfig> = {}) {
    this.config = {
      enableVideoCapture: true,
      enableAudioCapture: true,
      enableTabSwitchDetection: true,
      enableMultiplePersonDetection: true,
      enableSoundDetection: true,
      enableFullscreenLock: true,
      captureInterval: 5000,
      audioThreshold: 50,
      ...config,
    };
  }

  // Subscribe to proctoring events
  onEvent(callback: (event: ProctoringEvent) => void) {
    this.eventCallbacks.push(callback);
    return () => {
      this.eventCallbacks = this.eventCallbacks.filter(cb => cb !== callback);
    };
  }

  private emitEvent(event: ProctoringEvent) {
    this.events.push(event);
    this.eventCallbacks.forEach(cb => cb(event));
  }

  // Start proctoring session
  async start(): Promise<void> {
    if (this.isActive) return;
    
    this.isActive = true;
    this.events = [];
    this.tabSwitchCount = 0;

    try {
      // Initialize video and audio capture
      if (this.config.enableVideoCapture || this.config.enableAudioCapture) {
        await this.initializeMediaCapture();
      }

      // Enable tab switch detection
      if (this.config.enableTabSwitchDetection) {
        this.enableTabSwitchDetection();
      }

      // Enable fullscreen lock
      if (this.config.enableFullscreenLock) {
        await this.enableFullscreenMode();
      }

      // Prevent tab/window close
      this.preventTabClose();

      console.log('Proctoring started successfully');
    } catch (error) {
      console.error('Failed to start proctoring:', error);
      throw error;
    }
  }

  // Stop proctoring session
  stop(): void {
    if (!this.isActive) return;

    this.isActive = false;

    // Stop media streams
    if (this.videoStream) {
      this.videoStream.getTracks().forEach(track => track.stop());
      this.videoStream = null;
    }

    // Stop audio context
    if (this.audioContext) {
      this.audioContext.close();
      this.audioContext = null;
      this.analyser = null;
    }

    // Remove event listeners
    this.disableTabSwitchDetection();
    this.disablePreventTabClose();

    // Exit fullscreen
    if (document.fullscreenElement) {
      document.exitFullscreen();
    }

    console.log('Proctoring stopped');
  }

  // Initialize video and audio capture
  private async initializeMediaCapture(): Promise<void> {
    try {
      const constraints: MediaStreamConstraints = {
        video: this.config.enableVideoCapture ? { 
          width: { ideal: 1280 }, 
          height: { ideal: 720 },
          facingMode: 'user'
        } : false,
        audio: this.config.enableAudioCapture,
      };

      this.videoStream = await navigator.mediaDevices.getUserMedia(constraints);

      // Initialize audio analysis if enabled
      if (this.config.enableAudioCapture && this.config.enableSoundDetection) {
        this.initializeAudioAnalysis();
      }

      console.log('Media capture initialized');
    } catch (error) {
      console.error('Failed to initialize media capture:', error);
      throw new Error('Camera/Microphone access denied. Please allow access to continue.');
    }
  }

  // Initialize audio analysis for sound detection
  private initializeAudioAnalysis(): void {
    if (!this.videoStream) return;

    this.audioContext = new AudioContext();
    const source = this.audioContext.createMediaStreamSource(this.videoStream);
    this.analyser = this.audioContext.createAnalyser();
    this.analyser.fftSize = 256;
    source.connect(this.analyser);

    // Start monitoring audio levels
    this.monitorAudioLevels();
  }

  // Monitor audio levels for suspicious sounds
  private monitorAudioLevels(): void {
    if (!this.analyser || !this.isActive) return;

    const bufferLength = this.analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const checkAudio = () => {
      if (!this.isActive || !this.analyser) return;

      this.analyser.getByteFrequencyData(dataArray);
      const average = dataArray.reduce((a, b) => a + b) / bufferLength;

      // Detect suspicious sounds (voices, loud noises)
      if (average > this.config.audioThreshold) {
        this.emitEvent({
          type: 'suspicious_sound',
          timestamp: new Date(),
          severity: 'medium',
          details: `Audio level: ${average.toFixed(2)}`,
        });
      }

      setTimeout(checkAudio, 1000);
    };

    checkAudio();
  }

  // Enable tab switch detection
  private enableTabSwitchDetection(): void {
    window.addEventListener('blur', this.handleTabSwitch);
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
  }

  private disableTabSwitchDetection(): void {
    window.removeEventListener('blur', this.handleTabSwitch);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
  }

  private handleTabSwitch = () => {
    if (!this.isActive) return;

    this.tabSwitchCount++;
    this.emitEvent({
      type: 'tab_switch',
      timestamp: new Date(),
      severity: this.tabSwitchCount > 3 ? 'high' : 'medium',
      details: `Tab switch count: ${this.tabSwitchCount}`,
    });
  };

  private handleVisibilityChange = () => {
    if (!this.isActive) return;

    if (document.hidden) {
      this.tabSwitchCount++;
      this.emitEvent({
        type: 'tab_switch',
        timestamp: new Date(),
        severity: this.tabSwitchCount > 3 ? 'high' : 'medium',
        details: `Page hidden. Count: ${this.tabSwitchCount}`,
      });
    }
  };

  // Prevent tab/window close
  private preventTabClose(): void {
    window.addEventListener('beforeunload', this.handleBeforeUnload);
  }

  private disablePreventTabClose(): void {
    window.removeEventListener('beforeunload', this.handleBeforeUnload);
  }

  private handleBeforeUnload = (e: BeforeUnloadEvent) => {
    if (!this.isActive) return;

    e.preventDefault();
    e.returnValue = 'Test is in progress. Are you sure you want to leave?';
    
    this.emitEvent({
      type: 'tab_close_attempt',
      timestamp: new Date(),
      severity: 'high',
      details: 'User attempted to close the tab',
    });

    return e.returnValue;
  };

  // Enable fullscreen mode
  private async enableFullscreenMode(): Promise<void> {
    try {
      await document.documentElement.requestFullscreen();
      document.addEventListener('fullscreenchange', this.handleFullscreenChange);
    } catch (error) {
      console.warn('Fullscreen not supported or denied');
    }
  }

  private handleFullscreenChange = () => {
    if (!this.isActive) return;

    if (!document.fullscreenElement) {
      this.emitEvent({
        type: 'fullscreen_exit',
        timestamp: new Date(),
        severity: 'high',
        details: 'User exited fullscreen mode',
      });

      // Try to re-enter fullscreen
      if (this.config.enableFullscreenLock) {
        setTimeout(() => {
          if (this.isActive && !document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => {});
          }
        }, 100);
      }
    }
  };

  // Get video stream for preview
  getVideoStream(): MediaStream | null {
    return this.videoStream;
  }

  // Get all proctoring events
  getEvents(): ProctoringEvent[] {
    return [...this.events];
  }

  // Get tab switch count
  getTabSwitchCount(): number {
    return this.tabSwitchCount;
  }

  // Get violations summary
  getViolationsSummary(): { type: string; count: number; severity: string }[] {
    const summary = new Map<string, { count: number; maxSeverity: string }>();

    this.events.forEach(event => {
      const current = summary.get(event.type) || { count: 0, maxSeverity: 'low' };
      current.count++;
      
      if (event.severity === 'high' || (event.severity === 'medium' && current.maxSeverity === 'low')) {
        current.maxSeverity = event.severity;
      }

      summary.set(event.type, current);
    });

    return Array.from(summary.entries()).map(([type, data]) => ({
      type,
      count: data.count,
      severity: data.maxSeverity,
    }));
  }

  // Check if proctoring is active
  isProctoring(): boolean {
    return this.isActive;
  }
}
