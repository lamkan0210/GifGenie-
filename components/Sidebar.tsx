
import React from 'react';
import { Info, Layers, MoveHorizontal, PackageCheck } from 'lucide-react';

const Sidebar: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-slate-200 space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <Info className="w-5 h-5 text-indigo-600" />
        <h3 className="font-bold text-slate-800">快速提示</h3>
      </div>

      <div className="space-y-4">
        <div className="flex gap-4">
          <div className="bg-indigo-50 p-2 rounded-lg h-fit">
            <Layers className="w-4 h-4 text-indigo-600" />
          </div>
          <div>
            <h5 className="text-sm font-bold text-slate-700 mb-1">如何减小体积？</h5>
            <p className="text-xs text-slate-500 leading-relaxed">
              选择更低的 FPS（如 5 或 10）以及更小的宽度（如 320px）能显著减少生成的 GIF 大小。
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="bg-indigo-50 p-2 rounded-lg h-fit">
            <MoveHorizontal className="w-4 h-4 text-indigo-600" />
          </div>
          <div>
            <h5 className="text-sm font-bold text-slate-700 mb-1">时间截取建议</h5>
            <p className="text-xs text-slate-500 leading-relaxed">
              GIF 最好控制在 3-5 秒以内，这样不仅循环效果更好，也更容易在社交软件分享。
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="bg-indigo-50 p-2 rounded-lg h-fit">
            <PackageCheck className="w-4 h-4 text-indigo-600" />
          </div>
          <div>
            <h5 className="text-sm font-bold text-slate-700 mb-1">隐私保证</h5>
            <p className="text-xs text-slate-500 leading-relaxed">
              由于采用 WebAssembly 技术，您的视频从始至终都不会离开您的浏览器，完全离线安全。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
