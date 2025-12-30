
export interface ConversionSettings {
  fps: number;
  width: number;
  quality: number; // 1 (最好) - 20 (最快/体积小)
  startTime: number;
  endTime: number;
}

export interface VideoMetadata {
  duration: number;
  width: number;
  height: number;
  name: string;
}

// Added AIAnalysis interface used by the Gemini analysis service
export interface AIAnalysis {
  tags: string[];
  suggestedCaption: string;
  bestSegmentDescription: string;
}
