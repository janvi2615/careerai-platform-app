import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

const ChartJS = Chart;

// Global styling defaults for CareerAI dark theme
ChartJS.defaults.color = '#94a3b8'; // slate-400
ChartJS.defaults.font.family = 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif';
ChartJS.defaults.plugins.tooltip.backgroundColor = 'rgba(15, 23, 42, 0.95)'; // slate-900
ChartJS.defaults.plugins.tooltip.titleColor = '#f8fafc'; // slate-50
ChartJS.defaults.plugins.tooltip.bodyColor = '#e2e8f0'; // slate-200
ChartJS.defaults.plugins.tooltip.borderColor = '#334155'; // slate-700
ChartJS.defaults.plugins.tooltip.borderWidth = 1;
ChartJS.defaults.plugins.tooltip.padding = 10;
ChartJS.defaults.plugins.tooltip.cornerRadius = 8;

export default ChartJS;
