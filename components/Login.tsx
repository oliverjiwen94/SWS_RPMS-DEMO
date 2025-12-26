import React, { useState } from 'react';
import { Lock, Cpu, Fingerprint, ShieldCheck, Waves, Anchor, Zap } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [scanning, setScanning] = useState(false);

  const handleLogin = () => {
    setScanning(true);
    setTimeout(() => {
      onLogin();
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#000814]">
      {/* 核心深海光影背景 */}
      <div className="absolute inset-0 scifi-bg"></div>
      <div className="absolute inset-0 light-rays"></div>
      <div className="scanline"></div>
      
      {/* 增强型动态海洋背景 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        
        {/* 海雪/浮游生物粒子效果 (Marine Snow) */}
        <div className="absolute inset-0 z-0">
          {Array.from({ length: 40 }).map((_, i) => (
            <div 
              key={`snow-${i}`}
              className="absolute bg-white/20 rounded-full animate-[marine-snow_20s_infinite_linear]"
              style={{
                width: `${Math.random() * 2 + 1}px`,
                height: `${Math.random() * 2 + 1}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 20}s`,
                opacity: Math.random() * 0.5 + 0.1
              }}
            />
          ))}
        </div>

        {/* 巨型远洋科考船剪影 - 缓缓驶过 */}
        <div className="absolute top-[12%] -left-[100%] w-[150%] h-[220px] bg-black/40 blur-3xl animate-[float-vessel_120s_infinite_linear]" 
             style={{ clipPath: 'polygon(5% 90%, 15% 35%, 85% 35%, 95% 90%)' }}>
          <div className="absolute top-[20%] left-[20%] w-full h-[2px] bg-sky-500/10 shimmer"></div>
        </div>
        
        {/* 自动化深潜器 (AUV) - 快速移动 */}
        <div className="absolute top-[65%] -right-[20%] w-[150px] h-[40px] bg-sky-900/40 blur-xl rounded-full animate-[sub-move_45s_infinite_linear]">
            <div className="absolute -top-4 left-[45%] w-6 h-8 bg-sky-900/30 rounded-t-lg"></div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-4 bg-sky-400/20 animate-pulse rounded-full"></div>
        </div>

        {/* 蓝鲸剪影 - 优雅游动 */}
        <div className="absolute top-[40%] left-[-30%] w-[400px] h-[100px] bg-black/30 blur-[50px] rounded-[50%_40%_40%_50%] animate-[whale-swim_90s_infinite_linear]">
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-20 h-20 bg-black/20 blur-xl rounded-full"></div>
        </div>
        
        {/* 动态脉冲水母 */}
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={`jelly-${i}`} 
               className="absolute animate-[jelly-float_30s_infinite_ease-in-out]"
               style={{ 
                 left: `${15 + i * 15}%`, 
                 top: `${20 + i * 12}%`,
                 animationDelay: `${i * 3}s`
               }}>
            {/* 水母伞盖 */}
            <div className="w-12 h-16 bg-sky-400/10 blur-md rounded-full relative">
              {/* 水母触须 */}
              <div className="absolute bottom-[-20px] left-1/4 w-[1px] h-20 bg-sky-400/20 blur-[1px]"></div>
              <div className="absolute bottom-[-15px] left-1/2 w-[1px] h-24 bg-sky-400/20 blur-[1px]"></div>
              <div className="absolute bottom-[-20px] right-1/4 w-[1px] h-20 bg-sky-400/20 blur-[1px]"></div>
            </div>
          </div>
        ))}

        {/* 协同鱼群 */}
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={`school-${i}`} 
               className="absolute flex gap-3 animate-[fish-school_50s_infinite_linear]"
               style={{ top: `${15 + i * 20}%`, animationDelay: `${i * 7}s`, left: '-5%' }}>
            {[1, 2, 3, 4, 5].map(j => (
              <div key={j} className="w-3 h-1 bg-sky-400/10 blur-[2px] rounded-full" style={{ transform: `translateY(${Math.sin(j)*10}px)` }}></div>
            ))}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marine-snow {
          0% { transform: translateY(-10vh) translateX(0); opacity: 0; }
          10% { opacity: 0.5; }
          90% { opacity: 0.5; }
          100% { transform: translateY(110vh) translateX(20px); opacity: 0; }
        }
        @keyframes float-vessel {
          0% { transform: translateX(0) scaleX(1); opacity: 0.05; }
          50% { transform: translateX(60vw) scaleX(1); opacity: 0.15; }
          100% { transform: translateX(150vw) scaleX(1); opacity: 0.05; }
        }
        @keyframes sub-move {
          0% { transform: translateX(0); opacity: 0.3; }
          100% { transform: translateX(-180vw); opacity: 0.1; }
        }
        @keyframes whale-swim {
          0% { transform: translateX(0) scaleX(1); opacity: 0.05; }
          48% { transform: translateX(80vw) scaleX(1); opacity: 0.2; }
          50% { transform: translateX(82vw) scaleX(-1); }
          98% { transform: translateX(2vw) scaleX(-1); opacity: 0.2; }
          100% { transform: translateX(0) scaleX(1); opacity: 0.05; }
        }
        @keyframes jelly-float {
          0%, 100% { transform: translateY(0) rotate(0deg) scale(1); opacity: 0.2; }
          50% { transform: translateY(-150px) rotate(5deg) scale(1.1); opacity: 0.4; }
        }
        @keyframes fish-school {
          0% { transform: translateX(0); }
          100% { transform: translateX(130vw); }
        }
      `}</style>

      {/* 气泡上升粒子 */}
      <div className="particles">
        {Array.from({ length: 15 }).map((_, i) => (
          <div 
            key={i} 
            className="bubble" 
            style={{ 
              left: `${Math.random() * 100}%`, 
              width: `${Math.random() * 6 + 4}px`, 
              height: `${Math.random() * 6 + 4}px`, 
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${Math.random() * 12 + 8}s`
            }} 
          />
        ))}
      </div>

      <div className="w-full max-w-md p-8 relative z-10">
        <div className="scifi-panel p-10 rounded-2xl flex flex-col items-center">
          {/* 品牌标识 */}
          <div className="relative mb-8">
            <div className="w-24 h-24 bg-sky-500/10 border border-sky-400/30 rounded-full flex items-center justify-center relative group">
              <div className="absolute inset-0 rounded-full border border-sky-400/40 animate-[ping_4s_infinite] opacity-30"></div>
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-sky-400/20 animate-[spin_20s_linear_infinite]"></div>
              <Anchor className="text-sky-400 glow-text" size={44} />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-sky-500 p-1.5 rounded-full border-4 border-[#0a192f]">
               <Zap size={14} className="text-white" />
            </div>
          </div>

          <h1 className="text-3xl font-black orbitron text-white tracking-[0.3em] mb-2 uppercase glow-text text-center">
            SWS RMPS
          </h1>
          <p className="text-[10px] text-sky-400 font-mono tracking-[0.4em] mb-10 text-center opacity-70 uppercase">
            科技创新综合管控平台
          </p>

          <div className="w-full space-y-5">
            <div className="group relative">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Waves size={16} className="text-sky-600 group-focus-within:text-sky-400 transition-colors" />
              </div>
              <input 
                type="text" 
                defaultValue="SWS_管理员_01"
                className="w-full bg-sky-950/30 border border-sky-500/20 pl-12 pr-4 py-4 rounded-lg text-sm text-sky-100 focus:outline-none focus:border-sky-400 transition-all font-mono tracking-wider"
                placeholder="成员编号"
              />
            </div>
            <div className="group relative">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <Lock size={16} className="text-sky-600 group-focus-within:text-sky-400 transition-colors" />
              </div>
              <input 
                type="password" 
                defaultValue="********"
                className="w-full bg-sky-950/30 border border-sky-500/20 pl-12 pr-4 py-4 rounded-lg text-sm text-sky-100 focus:outline-none focus:border-sky-400 transition-all font-mono tracking-wider"
                placeholder="加密密钥"
              />
            </div>
          </div>

          <button 
            onClick={handleLogin}
            disabled={scanning}
            className="w-full mt-10 bg-sky-500/10 border border-sky-400/40 py-5 rounded-lg hover:bg-sky-500 hover:text-black transition-all group overflow-hidden relative shadow-[0_0_20px_rgba(0,242,255,0.1)]"
          >
            {scanning ? (
              <div className="flex items-center justify-center gap-4">
                <Fingerprint className="animate-pulse" size={24} />
                <span className="font-black orbitron tracking-[0.2em] text-sm">授权识别中...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-4">
                <ShieldCheck className="group-hover:scale-110 transition-transform" size={24} />
                <span className="font-black orbitron tracking-[0.2em] text-sm">登录</span>
              </div>
            )}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-sky-400/50 shimmer"></div>
          </button>

          <div className="mt-10 grid grid-cols-2 w-full gap-4 text-[9px] text-sky-700 font-mono">
            <div className="flex flex-col items-center p-3 border border-sky-500/10 bg-sky-950/20 rounded">
              <span className="opacity-50">作业深度: 4000米</span>
              <span className="text-emerald-500 font-bold">链路安全已确认</span>
            </div>
            <div className="flex flex-col items-center p-3 border border-sky-500/10 bg-sky-950/20 rounded">
              <span className="opacity-50">节点: 太平洋_A区</span>
              <span className="text-emerald-500 font-bold">实时数据同步中</span>
            </div>
          </div>
        </div>
        
        <p className="mt-8 text-center text-[10px] text-sky-900 orbitron tracking-widest uppercase">
          科技创新的不竭动力
        </p>
      </div>
    </div>
  );
};

export default Login;