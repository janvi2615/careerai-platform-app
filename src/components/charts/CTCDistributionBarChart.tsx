import React from 'react';
import { Bar } from 'react-chartjs-2';
import './ChartSetup';
import { useCareer } from '../../context/CareerContext';

export const CTCDistributionBarChart: React.FC = () => {
  const { predictionResult } = useCareer();

  const data = {
    labels: ['4.5 - 8 LPA', '8 - 14 LPA', '14 - 25 LPA', '> 25 LPA (Elite)'],
    datasets: [
      {
        label: '% of Total Campus Offers',
        data: [20, 28, 34, 18],
        backgroundColor: [
          'rgba(100, 116, 139, 0.85)', // Slate
          'rgba(168, 85, 247, 0.85)',  // Violet
          'rgba(99, 102, 241, 0.85)',  // Indigo
          'rgba(16, 185, 129, 0.85)',  // Emerald
        ],
        borderColor: [
          '#64748b',
          '#a855f7',
          '#6366f1',
          '#10b981'
        ],
        borderWidth: 1.5,
        borderRadius: 6,
      }
    ]
  };

  const avgExpectedCtc = (predictionResult.expectedCtcRange.min + predictionResult.expectedCtcRange.max) / 2;
  const studentTarget =
    avgExpectedCtc >= 25
      ? '> 25 LPA (Elite)'
      : avgExpectedCtc >= 14
      ? '14 - 25 LPA'
      : avgExpectedCtc >= 8
      ? '8 - 14 LPA'
      : '4.5 - 8 LPA';

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: {
          display: false
        },
        ticks: {
          color: (context: any) => {
            const label = data.labels[context.index];
            return label === studentTarget ? '#818cf8' : '#cbd5e1';
          },
          font: {
            size: 11,
            weight: 600
          }
        }
      },
      y: {
        min: 0,
        max: 40,
        grid: {
          color: 'rgba(51, 65, 85, 0.4)',
        },
        ticks: {
          color: '#94a3b8',
          callback: (value: any) => `${value}%`
        },
        title: {
          display: true,
          text: 'Share of Batch (%)',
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
            const value = context.parsed.y || 0;
            const studentsCount = [150, 210, 255, 135][context.dataIndex] || 0;
            return ` ${value}% of total offers (${studentsCount} students)`;
          },
          afterBody: (context: any) => {
            const firms = [
              'TCS Digital, Infosys SP, Cognizant GenC',
              'Dell, SAP Labs, public SaaS enterprises',
              'Swiggy, CRED, Zomato, Walmart, Cisco, Oracle',
              'Google, Microsoft, Uber, Atlassian, De Shaw'
            ];
            const targetNote = context[0]?.label === studentTarget ? ' ★ Your Target Bracket' : '';
            return `Recruiters: ${firms[context[0]?.dataIndex]}${targetNote}`;
          }
        }
      }
    }
  };

  return (
    <div className="w-full h-64 sm:h-72 flex items-center justify-center">
      <Bar data={data} options={options} />
    </div>
  );
};
