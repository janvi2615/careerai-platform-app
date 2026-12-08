import React from 'react';
import { Bar } from 'react-chartjs-2';
import './ChartSetup';
import { SkillGapItem } from '../../types';

interface SkillGapBarChartProps {
  skillGaps: SkillGapItem[];
  limit?: number;
}

export const SkillGapBarChart: React.FC<SkillGapBarChartProps> = ({
  skillGaps,
  limit = 5
}) => {
  const items = skillGaps.slice(0, limit);

  const labels = items.map(item => {
    if (item.skill.length > 22) {
      return item.skill.substring(0, 20) + '...';
    }
    return item.skill;
  });

  const currentData = items.map(item => item.currentLevel);
  const targetData = items.map(item => item.requiredLevel);

  const data = {
    labels,
    datasets: [
      {
        label: 'Current Proficiency',
        data: currentData,
        backgroundColor: 'rgba(99, 102, 241, 0.8)', // Indigo
        borderColor: '#6366f1',
        borderWidth: 1,
        borderRadius: 4,
      },
      {
        label: 'Target Requirement',
        data: targetData,
        backgroundColor: 'rgba(16, 185, 129, 0.7)', // Emerald
        borderColor: '#10b981',
        borderWidth: 1,
        borderRadius: 4,
      }
    ]
  };

  const options = {
    indexAxis: 'y' as const,
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        min: 0,
        max: 100,
        grid: {
          color: 'rgba(51, 65, 85, 0.4)',
        },
        ticks: {
          color: '#94a3b8',
          callback: (value: any) => `${value}%`
        }
      },
      y: {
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
          afterBody: (context: any) => {
            const dataIndex = context[0]?.dataIndex;
            if (dataIndex !== undefined && items[dataIndex]) {
              const gap = items[dataIndex].gap;
              const hours = items[dataIndex].estimatedHours;
              return `Deficit Gap: -${gap}% | Est. Study: ${hours} hrs`;
            }
            return '';
          }
        }
      }
    }
  };

  return (
    <div className="w-full h-72 sm:h-80 flex items-center justify-center">
      <Bar data={data} options={options} />
    </div>
  );
};
