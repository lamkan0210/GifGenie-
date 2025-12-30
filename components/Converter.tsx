
import React, { useState } from 'react';
import { Sparkles, Loader2, AlertCircle } from 'lucide-react';
import { ConversionSettings } from '../types';

interface ConverterProps {
  videoRef: React.RefObject<HTMLVideoElement>;
  settings: ConversionSettings;
  onResult: (url: string) => void;
  isProcessing: boolean;
  setIsProcessing: (val: boolean) => void;
  progress: number;
  setProgress: (val: number) => void;
}

const Converter: React.FC<ConverterProps> = ({ 
  videoRef, settings, onResult, isProcessing, setIsProcessing, progress, setProgress 
}) => {
  const [error, setError] = useState<string | null>(null);

  const getWorkerUrl = async (url: string) => {
    try {
      const response = await fetch(url);
      const code = await response.text();
      const blob = new Blob([code], { type: 'application/javascript' });
      return URL.createObjectURL(blob);
    } catch (e) {
      return url;
    }
  };

  const startConversion = async () => {
    const video = videoRef.current;
    if (!video || !video.videoWidth) {
      setError("视频未准备就绪");
      return;
    }

    setError(null);
    setIsProcessing(true);
    setProgress(0);

    try {
      // 加载 Worker 脚本
      const workerUrl = await getWorkerUrl('https://cdnjs.cloudflare.com/ajax/libs/gif.js/0.2.0/gif.worker.js');

      // @ts-ignore
      const gif = new GIF({
        workers: 4,
        quality: settings.quality, // 采样率，数值越大，体积越小
        width: Math.floor(settings.width),
        height: Math.floor((settings.width / video.videoWidth) * video.videoHeight),
        workerScript: workerUrl
      });

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) throw new Error("无法创建 Canvas");

      canvas.width = Math.floor(settings.width);
      canvas.height = Math.floor((settings.width / video.videoWidth) * video.videoHeight);

      // FPS 直接决定帧间隔（毫秒）
      const frameDelay = 1000 / settings.fps;
      const frameStep = 1 / settings.fps;
      let currentTime = settings.startTime;
      const duration = settings.endTime - settings.startTime;

      // 帧采集过程（阶段一：50% 进度）
      while (currentTime <= settings.endTime) {
        video.currentTime = currentTime;
        
        await new Promise((resolve) => {
          const onSeeked = () => {
            video.removeEventListener('seeked', onSeeked);
            resolve(true);
          };
          video.addEventListener('seeked', onSeeked);
        });

        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        gif.addFrame(ctx, { copy: true, delay: frameDelay });
        
        currentTime += frameStep;
        setProgress(((currentTime - settings.startTime) / duration) * 50);
      }

      // 渲染过程（阶段二：50-100% 进度）
      gif.on('progress', (p: number) => setProgress(50 + p * 50));

      gif.on('finished', (blob: Blob) => {
        onResult(URL.createObjectURL(blob));
        setIsProcessing(false);
        URL.revokeObjectURL(workerUrl);
      });

      gif.render();

    } catch (err: any) {
      setError("处理失败: " + err.message);
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex-[2] flex flex-col gap-2">
      <button 
        disabled={isProcessing}
        onClick={startConversion}
        className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all ${isProcessing ? 'bg-slate-100 text-slate-400' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-xl shadow-indigo-200 active:scale-[0.98]'}`}
      >
        {isProcessing ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>处理中 {Math.round(progress)}%</span>
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            <span>立即转换</span>
          </>
        )}
      </button>
      {error && <div className="text-rose-500 text-xs flex items-center gap-1"><AlertCircle className="w-3 h-3" />{error}</div>}
    </div>
  );
};

export default Converter;
