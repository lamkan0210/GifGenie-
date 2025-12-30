
import React, { useState, useRef } from 'react';
import { 
  FileVideo, 
  RefreshCcw, 
  Zap, 
  Layers, 
  Scissors,
  ChevronRight,
  Info,
  Heart,
  RotateCcw,
  Download
} from 'lucide-react';
import { ConversionSettings, VideoMetadata } from './types';

// 自定义组件
import Converter from './components/Converter';
import Sidebar from './components/Sidebar';

const App: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [metadata, setMetadata] = useState<VideoMetadata | null>(null);
  const [settings, setSettings] = useState<ConversionSettings>({
    fps: 10,
    width: 480,
    quality: 10,
    startTime: 0,
    endTime: 5
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [resultGif, setResultGif] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (videoUrl) URL.revokeObjectURL(videoUrl);
      const url = URL.createObjectURL(selectedFile);
      setFile(selectedFile);
      setVideoUrl(url);
      setResultGif(null);
    }
  };

  const onLoadedMetadata = () => {
    if (videoRef.current) {
      const meta = {
        duration: videoRef.current.duration,
        width: videoRef.current.videoWidth,
        height: videoRef.current.videoHeight,
        name: file?.name || '视频'
      };
      setMetadata(meta);
      setSettings(prev => ({
        ...prev,
        endTime: Math.min(5, meta.duration),
        width: meta.width > 800 ? 480 : meta.width
      }));
    }
  };

  const reset = () => {
    if (videoUrl) URL.revokeObjectURL(videoUrl);
    if (resultGif) URL.revokeObjectURL(resultGif);

    setFile(null);
    setVideoUrl(null);
    setMetadata(null);
    setResultGif(null);
    setIsProcessing(false);
    setProgress(0);
    setSettings({
      fps: 10,
      width: 480,
      quality: 10,
      startTime: 0,
      endTime: 5
    });
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <RefreshCcw className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">
              GifGenie <span className="text-indigo-600">极速动图</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold border border-emerald-100">
              <Heart className="w-3 h-3 fill-emerald-700" />
              离线转换 · 隐私保护
            </span>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <div className="lg:col-span-8 space-y-6">
            {!file ? (
              <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-12 text-center transition-all hover:border-indigo-400 group shadow-sm">
                <div className="bg-indigo-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <FileVideo className="w-10 h-10 text-indigo-600" />
                </div>
                <h2 className="text-2xl font-bold mb-2">拖拽视频或点击上传</h2>
                <p className="text-slate-500 mb-8 max-w-md mx-auto">
                  瞬间将 MP4、MOV 或 WEBM 视频转换为完美的循环 GIF。所有操作均在本地浏览器完成。
                </p>
                <label className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold cursor-pointer hover:bg-indigo-700 transition-shadow shadow-lg hover:shadow-indigo-200 inline-block">
                  选择视频文件
                  <input type="file" className="hidden" accept="video/*" onChange={handleFileChange} />
                </label>
              </div>
            ) : (
              <div className="space-y-6 animate-in fade-in duration-500">
                <div className="bg-slate-900 rounded-2xl overflow-hidden aspect-video relative group shadow-2xl">
                  <video 
                    ref={videoRef}
                    src={videoUrl || ''} 
                    className="w-full h-full object-contain"
                    controls
                    onLoadedMetadata={onLoadedMetadata}
                  />
                  {!metadata && (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm text-white font-medium">
                      正在读取视频...
                    </div>
                  )}
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold flex items-center gap-2">
                      <Scissors className="w-5 h-5 text-indigo-600" />
                      转换设置
                    </h3>
                    <div className="text-sm font-medium px-3 py-1 bg-slate-100 rounded-full text-slate-600 truncate max-w-[200px]">
                      {metadata?.name}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between items-end mb-2">
                          <label className="text-sm font-semibold text-slate-700">时间截取 (秒)</label>
                          <span className="text-xs text-indigo-600 font-mono">
                            {settings.startTime.toFixed(1)}s - {settings.endTime.toFixed(1)}s
                          </span>
                        </div>
                        <div className="space-y-4">
                          <input 
                            type="range" min="0" max={metadata?.duration || 10} step="0.1"
                            value={settings.startTime}
                            onChange={(e) => setSettings(s => ({ ...s, startTime: parseFloat(e.target.value) }))}
                            className="w-full accent-indigo-600 h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                          />
                          <input 
                            type="range" min="0" max={metadata?.duration || 10} step="0.1"
                            value={settings.endTime}
                            onChange={(e) => setSettings(s => ({ ...s, endTime: parseFloat(e.target.value) }))}
                            className="w-full accent-indigo-600 h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                       <div>
                        <label className="text-sm font-semibold text-slate-700 block mb-2">输出尺寸 (宽度)</label>
                        <div className="grid grid-cols-3 gap-2">
                          {[320, 480, 640].map(w => (
                            <button 
                              key={w} onClick={() => setSettings(s => ({ ...s, width: w }))}
                              className={`py-2 rounded-lg text-xs font-bold transition-all ${settings.width === w ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'}`}
                            >
                              {w}px
                            </button>
                          ))}
                        </div>
                      </div>

                      <div>
                        <label className="text-sm font-semibold text-slate-700 block mb-2">帧率 (FPS) - 影响大小</label>
                        <select 
                          value={settings.fps}
                          onChange={(e) => setSettings(s => ({ ...s, fps: parseInt(e.target.value) }))}
                          className="w-full bg-slate-50 border border-slate-200 p-2.5 rounded-lg text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                          <option value="5">5 (最小体积)</option>
                          <option value="10">10 (标准平衡)</option>
                          <option value="15">15 (高清流程)</option>
                          <option value="20">20 (极致丝滑)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button onClick={reset} className="px-6 py-4 border border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-100 transition-colors">
                    重选文件
                  </button>
                  <Converter 
                    videoRef={videoRef} settings={settings} onResult={setResultGif}
                    isProcessing={isProcessing} setIsProcessing={setIsProcessing}
                    progress={progress} setProgress={setProgress}
                  />
                </div>
              </div>
            )}

            {resultGif && (
              <div className="bg-white rounded-2xl p-6 shadow-xl border border-indigo-100 animate-in slide-in-from-bottom-4">
                <div className="flex items-center justify-between mb-4 gap-4">
                  <h3 className="text-xl font-bold text-slate-800">生成成功！</h3>
                  <div className="flex gap-2">
                    <button onClick={reset} className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl font-bold flex items-center gap-2 text-sm hover:bg-slate-50">
                      <RotateCcw className="w-4 h-4" /> 下一个
                    </button>
                    <a href={resultGif} download="converted.gif" className="bg-emerald-500 text-white px-5 py-2 rounded-xl font-bold flex items-center gap-2 text-sm hover:bg-emerald-600">
                      <Download className="w-4 h-4" /> 下载 GIF
                    </a>
                  </div>
                </div>
                <div className="rounded-xl overflow-hidden bg-slate-100 border border-slate-200 flex justify-center p-4">
                  <img src={resultGif} alt="Generated GIF" className="max-h-[400px] object-contain shadow-sm" />
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-4 space-y-6">
            <Sidebar />
            
            <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-2xl p-6 text-white space-y-4 shadow-lg">
              <div className="flex items-center gap-2 font-bold">
                 <Zap className="w-5 h-5 text-yellow-300" />
                 <h4>为什么 GifGenie 更快？</h4>
              </div>
              <p className="text-sm text-indigo-100 leading-relaxed">
                我们采用浏览器多线程 Worker 技术，在您的设备上直接进行采样，避免了云端上传和排队的等待时间。
              </p>
              <ul className="space-y-3">
                 <li className="flex items-center gap-3 text-sm">
                   <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                     <ChevronRight className="w-3 h-3" />
                   </div>
                   <span>100% 本地处理，视频不上传</span>
                 </li>
                 <li className="flex items-center gap-3 text-sm">
                   <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                     <ChevronRight className="w-3 h-3" />
                   </div>
                   <span>优化调色板算法，色彩更精准</span>
                 </li>
              </ul>
            </div>
          </div>

        </div>
      </main>

      <footer className="bg-white border-t border-slate-200 py-8 text-center text-slate-400 text-sm">
        <p>© 2024 GifGenie - 简单好用的 GIF 转换器</p>
      </footer>
    </div>
  );
};

export default App;
