import React, { useState, useEffect, useRef } from 'react';

const App = () => {
  const [status, setStatus] = useState('idle');
  const [currentStep, setCurrentStep] = useState(-1);
  const [logs, setLogs] = useState([]);
  const [metrics, setMetrics] = useState({ builds: 0, success: 0, failure: 0, uptime: '99.9%' });
  const [deploymentEnv, setDeploymentEnv] = useState('Staging');
  const logEndRef = useRef(null);

  const pipelineSteps = [
    { id: 0, name: 'Git Checkout', duration: 1000, cmd: 'git clone --depth 1 https://repo.internal/app-service.git' },
    { id: 1, name: 'Dependency Audit', duration: 1500, cmd: 'npm audit --audit-level=high' },
    { id: 2, name: 'Unit Testing', duration: 2500, cmd: 'jest --coverage --maxWorkers=4' },
    { id: 3, name: 'Security Scan', duration: 2000, cmd: 'snyk test --json > snyk-results.json' },
    { id: 4, name: 'Build Artifact', duration: 3000, cmd: 'npm run build:production' },
    { id: 5, name: 'Containerize', duration: 2500, cmd: 'docker build -t registry.io/app:v1.2.0 .' },
    { id: 6, name: 'Cloud Deploy', duration: 3500, cmd: `helm upgrade --install app-service ./charts --env=${deploymentEnv}` },
  ];

  const addLog = (msg, type = 'info') => {
    setLogs((prev) => [...prev, { time: new Date().toLocaleTimeString(), text: msg, type }]);
  };

  const runPipeline = async () => {
    if (status === 'running') return;
    setStatus('running');
    setLogs([]);
    addLog('🚀 Khởi tạo Pipeline CI/CD - Runner ID: #8821...', 'info');
    
    for (let i = 0; i < pipelineSteps.length; i++) {
      setCurrentStep(i);
      addLog(`[Step ${i+1}/${pipelineSteps.length}] ${pipelineSteps[i].cmd}`, 'cmd');
      await new Promise((resolve) => setTimeout(resolve, pipelineSteps[i].duration));
      
      if ((i === 2 || i === 3) && Math.random() < 0.1) {
        setStatus('failed');
        addLog(`❌ THẤT BẠI tại bước: ${pipelineSteps[i].name}`, 'error');
        addLog('Lý do: Phát hiện lỗi nghiêm trọng trong mã nguồn hoặc bảo mật.', 'error');
        setMetrics(prev => ({ ...prev, builds: prev.builds + 1, failure: prev.failure + 1 }));
        return;
      }
      addLog(`✅ Thành công: ${pipelineSteps[i].name}`, 'success');
    }
    setStatus('success');
    setCurrentStep(pipelineSteps.length);
    addLog(`🎉 Hoàn tất! Ứng dụng đã được cập nhật trên ${deploymentEnv}.`, 'success');
    setMetrics(prev => ({ ...prev, builds: prev.builds + 1, success: prev.success + 1 }));
  };

  const resetPipeline = () => {
    setStatus('idle');
    setCurrentStep(-1);
    setLogs([]);
  };

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div style={{ minHeight: '100vh', background: '#020617', color: '#e2e8f0', padding: '20px', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#fff', marginBottom: '10px' }}>
            DevOps <span style={{ color: '#3b82f6' }}>Pipeline</span>
          </h1>
          <p style={{ color: '#64748b' }}>Dashboard mô phỏng quy trình tự động hóa CI/CD</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '40px' }}>
          <div style={{ background: '#0f172a', border: '1px solid #1e293b', padding: '16px', borderRadius: '16px' }}>
            <p style={{ fontSize: '10px', color: '#64748b', marginBottom: '8px' }}>TỔNG BUILD</p>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#60a5fa' }}>{metrics.builds}</p>
          </div>
          <div style={{ background: '#0f172a', border: '1px solid #1e293b', padding: '16px', borderRadius: '16px' }}>
            <p style={{ fontSize: '10px', color: '#64748b', marginBottom: '8px' }}>THÀNH CÔNG</p>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#34d399' }}>{metrics.success}</p>
          </div>
          <div style={{ background: '#0f172a', border: '1px solid #1e293b', padding: '16px', borderRadius: '16px' }}>
            <p style={{ fontSize: '10px', color: '#64748b', marginBottom: '8px' }}>THẤT BẠI</p>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#f87171' }}>{metrics.failure}</p>
          </div>
          <div style={{ background: '#0f172a', border: '1px solid #1e293b', padding: '16px', borderRadius: '16px' }}>
            <p style={{ fontSize: '10px', color: '#64748b', marginBottom: '8px' }}>UPTIME</p>
            <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#fbbf24' }}>{metrics.uptime}</p>
          </div>
        </div>

        <div style={{ background: 'rgba(15, 23, 42, 0.5)', border: '1px solid #1e293b', borderRadius: '24px', padding: '32px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
            <div style={{ display: 'flex', background: '#1e293b', borderRadius: '8px', padding: '4px' }}>
              <button 
                onClick={() => setDeploymentEnv('Staging')}
                style={{
                  padding: '6px 16px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  background: deploymentEnv === 'Staging' ? '#2563eb' : 'transparent',
                  color: deploymentEnv === 'Staging' ? '#fff' : '#94a3b8'
                }}
              >
                STAGING
              </button>
              <button 
                onClick={() => setDeploymentEnv('Production')}
                style={{
                  padding: '6px 16px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  borderRadius: '6px',
                  border: 'none',
                  cursor: 'pointer',
                  background: deploymentEnv === 'Production' ? '#dc2626' : 'transparent',
                  color: deploymentEnv === 'Production' ? '#fff' : '#94a3b8'
                }}
              >
                PRODUCTION
              </button>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button 
                onClick={runPipeline}
                disabled={status === 'running'}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '12px 32px',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  borderRadius: '12px',
                  border: 'none',
                  cursor: status === 'running' ? 'not-allowed' : 'pointer',
                  background: status === 'running' ? '#1e293b' : 'linear-gradient(to right, #2563eb, #4f46e5)',
                  color: '#fff'
                }}
              >
                {status === 'running' ? '⏳' : '▶️'} Chạy Pipeline
              </button>
              <button 
                onClick={resetPipeline}
                style={{
                  padding: '12px',
                  background: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '12px',
                  cursor: 'pointer',
                  color: '#94a3b8'
                }}
              >
                🔄
              </button>
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', left: '27px', top: '24px', bottom: '24px', width: '2px', background: '#1e293b' }} />
            {pipelineSteps.map((step, index) => {
              const isActive = currentStep === index;
              const isCompleted = currentStep > index;
              const isError = status === 'failed' && currentStep === index;
              return (
                <div key={step.id} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '24px', marginBottom: '16px' }}>
                  <div style={{
                    zIndex: 10,
                    width: '56px',
                    height: '56px',
                    borderRadius: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px solid',
                    borderColor: isActive ? '#3b82f6' : isCompleted ? '#10b981' : isError ? '#ef4444' : '#1e293b',
                    background: isActive ? 'rgba(59, 130, 246, 0.2)' : isCompleted ? 'rgba(16, 185, 129, 0.1)' : isError ? 'rgba(239, 68, 68, 0.2)' : '#0f172a'
                  }}>
                    {isCompleted ? '✅' : isError ? '❌' : isActive ? '⏳' : '⏸️'}
                  </div>
                  <div style={{
                    flex: 1,
                    background: 'rgba(30, 41, 59, 0.3)',
                    padding: '16px',
                    borderRadius: '16px',
                    border: '1px solid rgba(51, 65, 85, 0.5)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <h3 style={{
                          fontWeight: 'bold',
                          color: isActive ? '#60a5fa' : isCompleted ? '#34d399' : '#e2e8f0',
                          marginBottom: '4px'
                        }}>
                          {step.name}
                        </h3>
                        <p style={{ fontSize: '10px', color: '#64748b', fontFamily: 'monospace' }}>
                          {isActive ? 'ĐANG THỰC THI...' : isCompleted ? 'THÀNH CÔNG' : isError ? 'THẤT BẠI' : 'ĐANG CHỜ'}
                        </p>
                      </div>
                      <div style={{ fontSize: '10px', color: '#475569', fontFamily: 'monospace' }}>
                        {step.duration / 1000}s
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{
          background: 'rgba(0, 0, 0, 0.8)',
          borderRadius: '24px',
          border: '1px solid #1e293b',
          padding: '24px',
          fontFamily: 'monospace',
          fontSize: '12px',
          maxHeight: '400px',
          overflowY: 'auto'
        }}>
          <div style={{ marginBottom: '16px', paddingBottom: '12px', borderBottom: '1px solid #1e293b', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#fbbf24' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#10b981' }} />
            <span style={{ marginLeft: '8px', color: '#64748b', fontSize: '10px' }}>terminal@devops-node: ~</span>
          </div>
          <div>
            {logs.length === 0 ? (
              <div style={{ textAlign: 'center', color: '#475569', padding: '40px' }}>
                <p>Hệ thống sẵn sàng.</p>
                <p>Bấm "Chạy Pipeline" để bắt đầu.</p>
              </div>
            ) : (
              logs.map((log, i) => (
                <div key={i} style={{ marginBottom: '8px' }}>
                  <span style={{ color: '#475569', marginRight: '8px' }}>[{log.time}]</span>
                  <span style={{
                    color: log.type === 'error' ? '#f87171' : 
                           log.type === 'success' ? '#34d399' : 
                           log.type === 'cmd' ? '#60a5fa' : '#94a3b8',
                    fontWeight: log.type === 'error' ? 'bold' : 'normal'
                  }}>
                    {log.type === 'cmd' ? '$ ' : ''}{log.text}
                  </span>
                </div>
              ))
            )}
            <div ref={logEndRef} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
