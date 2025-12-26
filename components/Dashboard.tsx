import React, { useState, useEffect } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, 
  AreaChart, Area
} from 'recharts';
import { 
  Zap, Clock, CheckCircle2, FileText, Sparkles,
  Award, Cpu, Target, Database, Terminal, Waves, Anchor
} from 'lucide-react';
import { MOCK_PROJECTS, MOCK_ACTIVITIES } from '../constants';
import { getRDMSInsights } from '../services/gemini';

const Dashboard: React.FC = () => {
  const [aiInsight, setAiInsight] = useState<string>("正在初始化神经分析...");
  const [loadingInsight, setLoadingInsight] = useState(false);

  useEffect(() => {
    const fetchInsight = async () => {
      setLoadingInsight(true);
      const data = {
        budget: { actual: 85, total: 120 },
        ip: { completed: 42, target: 50 },
        projects: MOCK_PROJECTS
      };
      const insight = await getRDMSInsights(data);
      setAiInsight(insight);
      setLoadingInsight(false);
    };
    fetchInsight();
  }, []);

  const ipTrendData = [
    { name: '一季度', 发明专利: 12, 实用新型: 18 },
    { name: '二季度', 发明专利: 19, 实用新型: 25 },
    { name: '三季度', 发明专利: 15, 实用新型: 20 },
    { name: '四季度', 发明专利: 22, 实用新型: 28 },
  ];

  return (
    <main className="p-8 space-y-8 relative z-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
      {/* 标题栏 */}
      <div className="flex justify-between items-end border-b border-sky-500/20 pb-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 scifi-panel rounded-full flex items-center justify-center border-2 border-sky-400/30">
            <Anchor className="text-sky-400 glow-text" size={32} />
          </div>
          <div>
            <h2 className="text-3xl font-black orbitron text-white tracking-[0.2em] glow-text uppercase">重点任务执行进展</h2>
            <div className="flex items-center gap-4 mt-2">
               <span className="text-[10px] font-mono text-sky-400 bg-sky-400/10 px-3 py-1 border border-sky-400/20 rounded flex items-center gap-2">
                 <Waves size={12} className="animate-pulse" /> SWS_RMPS_控制塔 v4.2
               </span>
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          <button className="px-5 py-2.5 scifi-panel bg-sky-500/5 text-xs font-black orbitron tracking-widest text-sky-400 hover:bg-sky-400 hover:text-black transition-all flex items-center gap-3">
            <Terminal size={16} /> 数据审计
          </button>
          <button className="px-5 py-2.5 bg-sky-500 text-black text-xs font-black orbitron tracking-[0.2em] hover:bg-white transition-all shadow-[0_0_20px_rgba(0,242,255,0.4)] rounded-sm">
            + 部署新科考任务
          </button>
        </div>
      </div>

      {/* AI 洞察栏 */}
      <div className="scifi-panel p-5 overflow-hidden relative group">
        <div className="absolute inset-0 bg-sky-500/5 shimmer opacity-20"></div>
        <div className="flex items-center gap-6 relative z-10">
          <div className="bg-sky-500/10 p-3 border border-sky-400/30 rounded-lg">
            <Sparkles className={loadingInsight ? "animate-spin text-sky-400" : "text-sky-400"} size={24} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3">
               <span className="text-[10px] font-black orbitron text-sky-400 uppercase tracking-[0.3em]">AI 神经分析实时反馈</span>
               <div className="flex gap-1">
                 {[1,2,3,4,5].map(i => <div key={i} className="w-1.5 h-1.5 bg-sky-500 animate-pulse" style={{ animationDelay: `${i*0.2}s` }}></div>)}
               </div>
            </div>
            <p className="text-base font-medium text-sky-100/80 italic mt-1 leading-relaxed">"{aiInsight}"</p>
          </div>
        </div>
      </div>

      {/* 指标矩阵 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: '科研经费执行', val: '86.4%', icon: <Zap size={20} />, color: 'text-sky-400', desc: '预算部署率' },
          { label: '核心专利产出', val: '42 / 50', icon: <Target size={20} />, color: 'text-amber-400', desc: '知识产权基准' },
          { label: '在研项目集群', val: '128', icon: <Database size={20} />, color: 'text-emerald-400', desc: '活跃节点数' },
          { label: '计算安全架构', val: '量子加密', icon: <Cpu size={20} />, color: 'text-purple-400', desc: '安全防御状态' },
        ].map((kpi, idx) => (
          <div key={idx} className="scifi-panel p-6 group hover:bg-sky-500/5 transition-all cursor-default">
            <div className="flex justify-between items-start mb-4">
              <span className={`p-3 bg-slate-800/60 border border-slate-700 rounded-lg ${kpi.color} shadow-lg`}>{kpi.icon}</span>
              <div className="flex flex-col items-end">
                <span className="text-[9px] font-mono text-sky-900 group-hover:text-sky-600 transition-colors uppercase">指标编号: METRIC_{idx+1}</span>
                <span className="text-[8px] font-mono text-sky-800 uppercase">{kpi.desc}</span>
              </div>
            </div>
            <p className="text-[11px] font-black text-sky-600 uppercase tracking-widest mb-1">{kpi.label}</p>
            <p className="text-3xl font-black orbitron text-white group-hover:glow-text transition-all tracking-tight">{kpi.val}</p>
          </div>
        ))}
      </div>

      {/* 分析区域 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-10">
        
        {/* 左侧：项目执行矩阵 */}
        <div className="lg:col-span-2 scifi-panel flex flex-col rounded-lg">
          <div className="p-6 border-b border-sky-500/10 flex justify-between items-center bg-sky-500/10">
            <h3 className="text-base font-black orbitron text-white tracking-[0.2em] flex items-center gap-3 uppercase">
              <Database size={20} className="text-sky-400" /> 项目生命周期执行矩阵
            </h3>
            <div className="flex gap-4">
               <span className="text-[10px] font-mono text-sky-600 bg-black/40 px-2 py-0.5 rounded border border-sky-900">过滤：活跃项目</span>
               <span className="text-[10px] font-mono text-sky-600 bg-black/40 px-2 py-0.5 rounded border border-sky-900">排序：优先级</span>
            </div>
          </div>
          <div className="p-6 space-y-5 max-h-[600px] overflow-y-auto custom-scrollbar">
            {MOCK_PROJECTS.map((proj) => (
              <div key={proj.id} className="p-5 bg-sky-950/10 border border-sky-500/10 hover:border-sky-500/50 hover:bg-sky-900/10 transition-all group rounded-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-sky-400/5 rounded-full -mr-12 -mt-12 group-hover:scale-150 transition-transform duration-1000"></div>
                
                <div className="flex justify-between items-center mb-4 relative z-10">
                  <div className="flex items-center gap-5">
                    <div className="w-12 h-12 rounded-lg border border-sky-500/20 flex items-center justify-center text-sky-400 bg-sky-500/5 font-black orbitron text-lg group-hover:shadow-[0_0_15px_#00f2ff33] transition-all">
                      {proj.id.split('-')[1].charAt(0)}
                    </div>
                    <div>
                      <h5 className="text-sm font-black text-white group-hover:text-sky-400 transition-colors uppercase tracking-tight leading-tight max-w-md">{proj.name}</h5>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-[10px] font-mono text-sky-700 bg-sky-950/50 px-2 rounded">序列号: {proj.id}</span>
                        <span className="text-[10px] font-mono text-sky-700 flex items-center gap-2"><Clock size={12} /> 最后同步: {proj.lastUpdated}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center gap-2">
                       <span className={`text-[9px] font-black px-3 py-1 rounded-full border ${
                        proj.stage === 'Approved' ? 'border-emerald-500/40 text-emerald-400 bg-emerald-500/5' : 'border-amber-500/40 text-amber-400 bg-amber-500/5'
                       } uppercase tracking-widest`}>
                        {proj.stage === 'Approved' ? '已立项' : '审核中'}
                       </span>
                    </div>
                    <span className="text-xl font-black orbitron text-white mt-2 group-hover:glow-text">{proj.progress}%</span>
                  </div>
                </div>
                <div className="h-2 bg-sky-950/60 rounded-full overflow-hidden border border-sky-900/30">
                   <div 
                    className="h-full bg-gradient-to-r from-sky-600 via-sky-400 to-white group-hover:from-white transition-all duration-1500 ease-out shadow-[0_0_10px_#00f2ff66]" 
                    style={{width: `${proj.progress}%`}}
                   ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 右侧：趋势图与日志 */}
        <div className="space-y-8 flex flex-col">
          <div className="scifi-panel p-6 flex flex-col h-[320px] rounded-lg">
            <h3 className="text-sm font-black orbitron text-white tracking-[0.2em] mb-6 flex justify-between items-center uppercase">
               <span>知识库产出趋势</span>
               <Waves size={18} className="text-sky-400" />
            </h3>
            <div className="flex-1">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={ipTrendData} margin={{top: 0, right: 0, left: -30, bottom: 0}}>
                  <defs>
                    <linearGradient id="colorWave" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#00f2ff" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,242,255,0.1)" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#475569', fontWeight: 'bold'}} />
                  <RechartsTooltip contentStyle={{backgroundColor: '#010b1a', border: '1px solid #00f2ff', borderRadius: '8px'}} />
                  <Area type="monotone" dataKey="发明专利" stroke="#00f2ff" strokeWidth={3} fillOpacity={1} fill="url(#colorWave)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="scifi-panel p-6 flex flex-col flex-1 rounded-lg">
            <h3 className="text-sm font-black orbitron text-white tracking-[0.2em] mb-6 uppercase flex items-center justify-between">
              <span>深海科研日志流</span>
              <Terminal size={18} className="text-sky-600" />
            </h3>
            <div className="space-y-6 flex-1 overflow-y-auto custom-scrollbar pr-2">
              {MOCK_ACTIVITIES.map((activity) => (
                <div key={activity.id} className="flex gap-4 relative group cursor-default">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center group-hover:border-sky-400 transition-all group-hover:shadow-[0_0_10px_#00f2ff33]">
                      {activity.type === 'Project' && <FileText size={18} className="text-sky-400" />}
                      {activity.type === 'IP' && <Zap size={18} className="text-emerald-400" />}
                      {activity.type === 'Award' && <Award size={18} className="text-amber-400" />}
                    </div>
                    <div className="w-[1px] flex-1 bg-sky-500/20 my-2 group-hover:bg-sky-400/50 transition-colors"></div>
                  </div>
                  <div className="flex-1 pb-6">
                    <p className="text-xs font-black text-sky-100 group-hover:text-sky-400 transition-colors uppercase leading-tight">{activity.title}</p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-[10px] font-mono text-sky-700 bg-sky-950/40 px-1.5 rounded">用户: {activity.user}</span>
                      <span className="text-[10px] font-mono text-sky-800">{activity.timestamp}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 py-3 border border-sky-500/20 rounded-sm text-[10px] font-black orbitron text-sky-700 hover:text-sky-400 hover:bg-sky-500/5 transition-all tracking-[0.3em] uppercase">
              提取遥测日志数据
            </button>
          </div>
        </div>

      </div>
    </main>
  );
};

export default Dashboard;