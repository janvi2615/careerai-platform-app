import React from 'react';
import { Radar } from 'react-chartjs-2';
import './ChartSetup';
import { StudentProfile } from '../../types';
import { computeSkillGaps } from '../../services/careerIntelligence';

interface SkillRadarChartProps {
  studentProfile: StudentProfile;
  limit?: number;
}

export const SkillRadarChart: React.FC<SkillRadarChartProps> = ({
  studentProfile,
  limit = 6
}) => {
  const allGaps = computeSkillGaps(studentProfile);
  // Pick top benchmark skills
  const skillsToDisplay = allGaps.slice(0, limit);

  // Shorten labels slightly for radar display clarity on mobile
  const labels = skillsToDisplay.map(item => {
    const name = item.skill;
    if (name.includes('(')) {
      return name.split('(')[0].trim();
    }
    if (name.length > 20) {
      return name.substring(0, 18) + '...';
    }
    return name;
  });

  const studentLevels = skillsToDisplay.map(item => item.currentLevel);
  const benchmarkLevels = skillsToDisplay.map(item => item.requiredLevel);

  const data = {
    labels,
    datasets: [
      {
        label: 'Your Current Level',
        data: studentLevels,
        backgroundColor: 'rgba(99, 102, 241, 0.25)', // Indigo transparent
        borderColor: '#818cf8',
        borderWidth: 2,
        pointBackgroundColor: '#818cf8',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#818cf8',
        pointRadius: 4,
      },
      {
        label: `${studentProfile.targetRole} Benchmark`,
        data: benchmarkLevels,
        backgroundColor: 'rgba(16, 185, 129, 0.12)', // Emerald transparent
        borderColor: '#10b981',
        borderWidth: 2,
        borderDash: [4, 4],
        pointBackgroundColor: '#10b981',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: '#10b981',
        pointRadius: 3,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      r: {
        angleLines: {
          color: 'rgba(51, 65, 85, 0.6)', // slate-700
        },
        grid: {
          color: 'rgba(51, 65, 85, 0.4)', // slate-700
        },
        pointLabels: {
          color: '#cbd5e1',
          font: {
            size: 11,
            weight: 600,
          },
          padding: 8
        },
        ticks: {
          color: '#64748b',
          backdropColor: 'transparent',
          stepSize: 20,
          font: {
            size: 9
          }
        },
        min: 0,
        max: 100,
      }
    },
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          color: '#cbd5e1',
          boxWidth: 12,
          padding: 12,
          font: {
            size: 11,
            weight: 500
          }
        }
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const label = context.dataset.label || '';
            const value = context.parsed.r || 0;
            return ` ${label}: ${value}%`;
          }
        }
      }
    }
  };

  return (
    <div className="w-full h-72 sm:h-80 flex items-center justify-center">
      <Radar data={data} options={options} />
    </div>
  );
};
