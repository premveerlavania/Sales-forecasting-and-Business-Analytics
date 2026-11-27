import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Database,
  Filter,
  BarChart3,
  Cpu,
  LayoutDashboard,
  ArrowRight,
  CheckCircle,
} from 'lucide-react';

export default function WorkflowPipeline() {
  const navigate = useNavigate();
  const location = useLocation();

  const stages = [
    {
      id: 1,
      title: 'Historical Sales Data',
      stepNum: '01',
      icon: Database,
      route: '/historical-data',
      description: 'Raw dataset intake & records',
      isActive: location.pathname === '/historical-data',
    },
    {
      id: 2,
      title: 'Data Preprocessing',
      stepNum: '02',
      icon: Filter,
      route: '/historical-data',
      description: 'Cleaning, nulls & outliers',
      isActive: location.pathname === '/historical-data',
    },
    {
      id: 3,
      title: 'Data Analysis & Features',
      stepNum: '03',
      icon: BarChart3,
      route: '/analysis',
      description: 'Trends, category & seasonality',
      isActive: location.pathname === '/analysis',
    },
    {
      id: 4,
      title: 'ML Forecasting Model',
      stepNum: '04',
      icon: Cpu,
      route: '/forecasting',
      description: 'ARIMA, Prophet & Random Forest',
      isActive: location.pathname === '/forecasting',
    },
    {
      id: 5,
      title: 'Sales Prediction & Dashboard',
      stepNum: '05',
      icon: LayoutDashboard,
      route: '/',
      description: 'Business KPIs & strategic insights',
      isActive: location.pathname === '/' || location.pathname === '/insights',
    },
  ];

  return (
    <div className="pipeline-container">
      <div className="pipeline-label-bar">
        <span>SYSTEM WORKFLOW PIPELINE</span>
      </div>

      <div className="pipeline-stepper">
        {stages.map((stage, idx) => {
          const Icon = stage.icon;
          return (
            <React.Fragment key={stage.id}>
              <div
                className={`pipeline-step ${stage.isActive ? 'active' : ''}`}
                onClick={() => navigate(stage.route)}
                title={`Click to navigate to ${stage.title}`}
                style={{ cursor: 'pointer' }}
              >
                <span className="pipeline-step-badge">{stage.stepNum}</span>
                <Icon size={16} />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{stage.title}</span>
                  <span style={{ fontSize: '0.675rem', color: stage.isActive ? '#1d4ed8' : '#94a3b8' }}>
                    {stage.description}
                  </span>
                </div>
                {stage.isActive && <CheckCircle size={14} color="#2563eb" />}
              </div>

              {idx < stages.length - 1 && (
                <div className="pipeline-divider">
                  <ArrowRight size={14} />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
