import React, { forwardRef } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

const ChartDisplay = forwardRef(({ data, type, options }, ref) => {
  // prepare labels and values
  const labels = data
    .filter((d) => d.category && d.value !== '')
    .map((d) => d.category);
  const values = data
    .filter((d) => d.category && d.value !== '')
    .map((d) => Number(d.value));

  if (labels.length === 0 || values.length === 0) {
    return <p>Harap masukkan setidaknya satu kategori dan nilai numerik yang valid untuk menampilkan grafik.</p>;
  }

  // generate a color palette if not provided
  const defaultColors = [
    'rgba(75,192,192,0.4)',
    'rgba(255,99,132,0.4)',
    'rgba(255,205,86,0.4)',
    'rgba(54,162,235,0.4)',
    'rgba(153,102,255,0.4)',
    'rgba(255,159,64,0.4)'
  ];

  const bgColors =
    options?.backgroundColor ||
    values.map((_, i) => defaultColors[i % defaultColors.length]);
  const bdColors =
    options?.borderColor ||
    values.map((_, i) => {
      const c = defaultColors[i % defaultColors.length];
      // make border a bit darker
      return c.replace('0.4', '1');
    });

  const chartData = {
    labels,
    datasets: [
      {
        label: options?.label || 'Data',
        data: values,
        backgroundColor: bgColors,
        borderColor: bdColors,
        borderWidth: options?.borderWidth || 1,
      },
    ],
  };

  // extend options for pie to include percentage/degree info
  const computedOptions = {
    ...options,
  };

  if (type === 'pie') {
    const total = values.reduce((sum, v) => sum + v, 0);
    computedOptions.plugins = {
      ...(computedOptions.plugins || {}),
      tooltip: {
        callbacks: {
          label: function (context) {
            const value = context.parsed;
            const percent = total ? ((value / total) * 100).toFixed(1) : 0;
            const degrees = total ? ((value / total) * 360).toFixed(1) : 0;
            return `${context.label}: ${value} (${percent}% / ${degrees}°)`;
          },
        },
      },
    };
  }

  switch (type) {
    case 'line':
      return <Line ref={ref} data={chartData} options={computedOptions} />;
    case 'pie':
      return <Pie ref={ref} data={chartData} options={computedOptions} />;
    case 'bar':
    default:
      return <Bar ref={ref} data={chartData} options={computedOptions} />;
  }
});

export default ChartDisplay;