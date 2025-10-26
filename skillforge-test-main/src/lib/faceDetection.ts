// Face Detection Service using TensorFlow.js
// Detects multiple faces, no face scenarios

export interface FaceDetectionResult {
  faceCount: number;
  hasFace: boolean;
  multipleFaces: boolean;
  confidence: number;
  timestamp: Date;
}

export class FaceDetectionService {
  private model: any = null;
  private isInitialized: boolean = false;
  private videoElement: HTMLVideoElement | null = null;
  private canvasElement: HTMLCanvasElement | null = null;
  private detectionInterval: number | null = null;
  private onDetectionCallback: ((result: FaceDetectionResult) => void) | null = null;

  // Initialize the face detection model
  async initialize(): Promise<void> {
    if (this.isInitialized) return;

    try {
      // Dynamically import TensorFlow.js and face detection model
      const tf = await import('@tensorflow/tfjs');
      const blazeface = await import('@tensorflow-models/blazeface');

      // Load the BlazeFace model (lightweight face detection)
      await tf.ready();
      this.model = await blazeface.load();
      this.isInitialized = true;

      console.log('Face detection model loaded successfully');
    } catch (error) {
      console.error('Failed to load face detection model:', error);
      throw new Error('Failed to initialize face detection. Please check your internet connection.');
    }
  }

  // Start face detection
  async startDetection(
    videoStream: MediaStream,
    callback: (result: FaceDetectionResult) => void,
    intervalMs: number = 2000
  ): Promise<void> {
    if (!this.isInitialized) {
      await this.initialize();
    }

    this.onDetectionCallback = callback;

    // Create video element for detection
    this.videoElement = document.createElement('video');
    this.videoElement.srcObject = videoStream;
    this.videoElement.autoplay = true;
    this.videoElement.playsInline = true;
    this.videoElement.muted = true;

    // Wait for video to be ready
    await new Promise((resolve) => {
      if (this.videoElement) {
        this.videoElement.onloadedmetadata = resolve;
      }
    });

    // Start detection loop
    this.detectionInterval = window.setInterval(() => {
      this.detectFaces();
    }, intervalMs);

    console.log('Face detection started');
  }

  // Stop face detection
  stopDetection(): void {
    if (this.detectionInterval) {
      clearInterval(this.detectionInterval);
      this.detectionInterval = null;
    }

    if (this.videoElement) {
      this.videoElement.pause();
      this.videoElement.srcObject = null;
      this.videoElement = null;
    }

    if (this.canvasElement) {
      this.canvasElement = null;
    }

    this.onDetectionCallback = null;
    console.log('Face detection stopped');
  }

  // Detect faces in current video frame
  private async detectFaces(): Promise<void> {
    if (!this.model || !this.videoElement || !this.onDetectionCallback) return;

    try {
      // Run face detection
      const predictions = await this.model.estimateFaces(this.videoElement, false);

      const faceCount = predictions.length;
      const hasFace = faceCount > 0;
      const multipleFaces = faceCount > 1;

      // Calculate average confidence
      const confidence = predictions.length > 0
        ? predictions.reduce((sum: number, pred: any) => sum + (pred.probability || 0), 0) / predictions.length
        : 0;

      const result: FaceDetectionResult = {
        faceCount,
        hasFace,
        multipleFaces,
        confidence,
        timestamp: new Date(),
      };

      this.onDetectionCallback(result);
    } catch (error) {
      console.error('Face detection error:', error);
    }
  }

  // Draw detection results on canvas (for debugging/preview)
  drawDetections(
    canvas: HTMLCanvasElement,
    predictions: any[]
  ): void {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    predictions.forEach((prediction: any) => {
      // Draw bounding box
      const start = prediction.topLeft;
      const end = prediction.bottomRight;
      const size = [end[0] - start[0], end[1] - start[1]];

      ctx.strokeStyle = '#00ff00';
      ctx.lineWidth = 2;
      ctx.strokeRect(start[0], start[1], size[0], size[1]);

      // Draw landmarks (eyes, nose, mouth, ears)
      if (prediction.landmarks) {
        ctx.fillStyle = '#ff0000';
        prediction.landmarks.forEach((landmark: number[]) => {
          ctx.beginPath();
          ctx.arc(landmark[0], landmark[1], 3, 0, 2 * Math.PI);
          ctx.fill();
        });
      }

      // Draw confidence
      ctx.fillStyle = '#00ff00';
      ctx.font = '16px Arial';
      ctx.fillText(
        `Confidence: ${(prediction.probability * 100).toFixed(1)}%`,
        start[0],
        start[1] - 5
      );
    });
  }

  // Check if model is initialized
  isReady(): boolean {
    return this.isInitialized;
  }
}

// Singleton instance
export const faceDetectionService = new FaceDetectionService();
