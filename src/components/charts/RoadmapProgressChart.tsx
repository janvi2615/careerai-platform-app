import React from 'react';
import { Chart } from 'react-chartjs-2';
import './ChartSetup';
import { RoadmapPhase } from '../../types';

interface RoadmapProgressChartProps {
  roadmapPhases: RoadmapPhase[];
}

export const RoadmapProgressChart: React.FC<RoadmapProgressChartProps> = ({
  roadmapPhases
}) => {
  const labels = roadmapPhases.map(
    p => `Phase ${p.phaseNumber}: ${p.phaseTitle.split('&')[0].trim()}`
  );

  const completionPercentages = roadmapPhases.map(p => {
    const total = p.tasks.length;
    if (total === 0) return 0;
    const completed = p.tasks.filter(t => t.completed).length;
    return Math.round((completed / total) * 100);
  });

  const completedHours = roadmapPhases.map(p => {
    return p.tasks
      .filter(t => t.completed)
      .reduce((sum, t) => sum + t.estimatedHours, 0);
  });

  const totalHours = roadmapPhases.map(p => {
    return p.tasks.reduce((sum, t) => sum + t.estimatedHours, 0);
  });

  const data = {
    labels,
    datasets: [
      {
        type: 'line' as const,
        label: 'Milestones Completed (%)',
        data: completionPercentages,
        borderColor: '#10b981', // emerald
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
        borderWidth: 3,
        pointBackgroundColor: '#10b981',
        pointRadius: 5,
        yAxisID: 'yPercent',
        tension: 0.35,
      },
      {
        type: 'bar' as const,
        label: 'Invested Study Hours',
        data: completedHours,
        backgroundColor: 'rgba(99, 102, 241, 0.85)', // indigo
        borderColor: '#6366f1',
        borderWidth: 1,
        borderRadius: 6,
        yAxisID: 'yHours',
      },
      {
        type: 'bar' as const,
        label: 'Total Planned Hours',
        data: totalHours,
        backgroundColor: 'rgba(51, 65, 85, 0.5)', // slate-700
        borderColor: '#475569',
        borderWidth: 1,
        borderRadius: 6,
        yAxisID: 'yHours',
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(51, 65, 85, 0.3)',
        },
        ticks: {
          color: '#cbd5e1',
          font: {
            size: 11
          }
        }
      },
      yHours: {
        type: 'linear' as const,
        position: 'left' as const,
        grid: {
          color: 'rgba(51, 65, 85, 0.3)',
        },
        ticks: {
          color: '#94a3b8',
          callback: (value: any) => `${value}h`
        },
        title: {
          display: true,
          text: 'Study Hours',
          color: '#94a3b8',
          font: {
            size: 11
          }
        }
      },
      yPercent: {
        type: 'linear' as const,
        position: 'right' as const,
        min: 0,
        max: 100,
        grid: {
          drawOnChartArea: false,
        },
        ticks: {
          color: '#10b981',
          callback: (value: any) => `${value}%`
        },
        title: {
          display: true,
          text: 'Completion %',
          color: '#10b981',
          font: {
            size: 11
          }
        }
      }
    },
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#cbd5e1',
          boxWidth: 12,
          padding: 10,
          font: {
            size: 11
          }
        }
      },
      tooltip: {
        callbacks: {
          footer: (tooltipItems: any[]) => {
            const index = tooltipItems[0]?.dataIndex;
            if (index !== undefined && roadmapPhases[index]) {
              return `Phase Goal: ${roadmapPhases[index].goal}`;
            }
            return '';
          }
        }
      }
    }
  };

  return (
    <div className="w-full h-72 sm:h-80 flex items-center justify-center">
      <Chart type="bar" data={data} options={options} />
    </div>
  );
};
