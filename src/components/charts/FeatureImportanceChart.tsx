import React from 'react';
import { Bar } from 'react-chartjs-2';
import './ChartSetup';
import { PredictionFactor } from '../../types';

interface FeatureImportanceChartProps {
  factors: PredictionFactor[];
}

export const FeatureImportanceChart: React.FC<FeatureImportanceChartProps> = ({
  factors
}) => {
  // Sort factors by magnitude
  const sorted = [...factors].sort((a, b) => b.weight - a.weight);

  const labels = sorted.map(f => f.factor);
  const values = sorted.map(f => (f.impact === 'negative' ? -f.weight : f.weight));
  const backgroundColors = sorted.map(f =>
    f.impact === 'positive'
      ? 'rgba(16, 185, 129, 0.85)' // Emerald
      : f.impact === 'negative'
      ? 'rgba(244, 63, 94, 0.85)' // Rose
      : 'rgba(148, 163, 184, 0.7)' // Slate
  );
  const borderColors = sorted.map(f =>
    f.impact === 'positive' ? '#10b981' : f.impact === 'negative' ? '#f43f5e' : '#94a3b8'
  );

  const data = {
    labels,
    datasets: [
      {
        label: 'SHAP Decision Weight Contribution (%)',
        data: values,
        backgroundColor: backgroundColors,
        borderColor: borderColors,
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
        grid: {
          color: (context: any) =>
            context.tick.value === 0 ? 'rgba(255, 255, 255, 0.3)' : 'rgba(51, 65, 85, 0.4)',
          lineWidth: (context: any) => (context.tick.value === 0 ? 2 : 1),
        },
        ticks: {
          color: '#94a3b8',
          callback: (value: any) => `${value > 0 ? '+' : ''}${value}%`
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
        display: false
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const index = context.dataIndex;
            const factor = sorted[index];
            const sign = factor.impact === 'positive' ? '+' : factor.impact === 'negative' ? '-' : '';
            return ` ${sign}${factor.weight}% ${factor.impact === 'positive' ? 'Positive Driver' : 'Negative Drag'}`;
          },
          afterBody: (context: any) => {
            const index = context[0]?.dataIndex;
            if (index !== undefined && sorted[index]) {
              return `Details: ${sorted[index].description}`;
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
