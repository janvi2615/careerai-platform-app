import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import './ChartSetup';

interface TierLikelihoodDoughnutChartProps {
  tierBreakdown: {
    tier1Product: number;
    tier2Unicorn: number;
    startupGrowth: number;
    tier3Enterprise: number;
  };
  overallProbability: number;
}

export const TierLikelihoodDoughnutChart: React.FC<TierLikelihoodDoughnutChartProps> = ({
  tierBreakdown,
  overallProbability
}) => {
  const data = {
    labels: [
      'Tier-1 (FAANG / MNC)',
      'Tier-2 (Unicorns)',
      'Growth Startups',
      'Tier-3 Enterprise'
    ],
    datasets: [
      {
        data: [
          tierBreakdown.tier1Product,
          tierBreakdown.tier2Unicorn,
          tierBreakdown.startupGrowth,
          tierBreakdown.tier3Enterprise
        ],
        backgroundColor: [
          'rgba(16, 185, 129, 0.85)', // Emerald
          'rgba(99, 102, 241, 0.85)', // Indigo
          'rgba(168, 85, 247, 0.85)', // Purple/Violet
          'rgba(100, 116, 139, 0.85)'  // Slate
        ],
        borderColor: [
          '#10b981',
          '#6366f1',
          '#a855f7',
          '#64748b'
        ],
        borderWidth: 2,
        hoverOffset: 8,
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '72%',
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: '#cbd5e1',
          boxWidth: 12,
          padding: 14,
          font: {
            size: 11,
            weight: 500
          }
        }
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const label = context.label || '';
            const value = context.parsed || 0;
            return ` ${label}: ${value}% Shortlist Chance`;
          }
        }
      }
    }
  };

  return (
    <div className="relative w-full flex flex-col items-center justify-center">
      <div className="relative h-64 sm:h-72 w-full max-w-[340px] flex items-center justify-center">
        <Doughnut data={data} options={options} />
        {/* Center overlay showing composite placement odds */}
        <div className="absolute inset-0 top-[-26px] flex flex-col items-center justify-center pointer-events-none">
          <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {overallProbability}%
          </span>
          <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">
            Composite Odds
          </span>
        </div>
      </div>
    </div>
  );
};
