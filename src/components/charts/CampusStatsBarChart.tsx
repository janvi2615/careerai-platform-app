import React, { useState } from 'react';
import { Bar } from 'react-chartjs-2';
import './ChartSetup';
import { CAMPUS_PLACEMENT_STATS } from '../../data/initialData';

export const CampusStatsBarChart: React.FC = () => {
  const [metric, setMetric] = useState<'packages' | 'placementRate'>('packages');

  const branches = CAMPUS_PLACEMENT_STATS.map(s => s.branch);

  const packageData = {
    labels: branches,
    datasets: [
      {
        label: 'Average Package (LPA)',
        data: CAMPUS_PLACEMENT_STATS.map(s => s.averagePackageLPA),
        backgroundColor: 'rgba(99, 102, 241, 0.85)', // Indigo
        borderColor: '#6366f1',
        borderWidth: 1,
        borderRadius: 4,
      },
      {
        label: 'Highest Package (LPA)',
        data: CAMPUS_PLACEMENT_STATS.map(s => s.highestPackageLPA),
        backgroundColor: 'rgba(16, 185, 129, 0.85)', // Emerald
        borderColor: '#10b981',
        borderWidth: 1,
        borderRadius: 4,
      }
    ]
  };

  const placementData = {
    labels: branches,
    datasets: [
      {
        label: 'Placement Success Rate (%)',
        data: CAMPUS_PLACEMENT_STATS.map(s => s.placedPercentage),
        backgroundColor: 'rgba(168, 85, 247, 0.85)', // Violet
        borderColor: '#a855f7',
        borderWidth: 1,
        borderRadius: 4,
      }
    ]
  };

  const packageOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: '#cbd5e1',
          font: {
            size: 11,
            weight: 500
          }
        }
      },
      y: {
        min: 0,
        max: 60,
        grid: {
          color: 'rgba(51, 65, 85, 0.4)',
        },
        ticks: {
          color: '#94a3b8',
          callback: (value: any) => `₹${value}L`
        },
        title: {
          display: true,
          text: 'Compensation (LPA)',
          color: '#94a3b8',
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
          label: (context: any) => {
            return ` ${context.dataset.label}: ₹${context.parsed.y} LPA`;
          }
        }
      }
    }
  };

  const placementOptions = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: '#cbd5e1',
          font: {
            size: 11,
            weight: 500
          }
        }
      },
      y: {
        min: 60,
        max: 100,
        grid: {
          color: 'rgba(51, 65, 85, 0.4)',
        },
        ticks: {
          color: '#94a3b8',
          callback: (value: any) => `${value}%`
        },
        title: {
          display: true,
          text: 'Placement Rate (%)',
          color: '#94a3b8',
          font: {
            size: 11
          }
        }
      }
    },
    plugins: {
      legend: {
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            return ` Placement Rate: ${context.parsed.y}%`;
          }
        }
      }
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-end">
        <div className="flex items-center bg-slate-800/80 p-1 rounded-lg border border-slate-700/60 text-xs">
          <button
            type="button"
            onClick={() => setMetric('packages')}
            className={`px-2.5 py-1 font-semibold rounded-md transition-all ${
              metric === 'packages' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            CTC Packages (LPA)
          </button>
          <button
            type="button"
            onClick={() => setMetric('placementRate')}
            className={`px-2.5 py-1 font-semibold rounded-md transition-all ${
              metric === 'placementRate' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Placement Rate (%)
          </button>
        </div>
      </div>

      <div className="w-full h-72 sm:h-80 flex items-center justify-center">
        {metric === 'packages' ? (
          <Bar data={packageData} options={packageOptions} />
        ) : (
          <Bar data={placementData} options={placementOptions} />
        )}
      </div>
    </div>
  );
};
