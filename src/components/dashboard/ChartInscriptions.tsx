import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Chart from 'chart.js/auto';
import { donneesInscriptionsParMois, theme } from '../../data/mockData';

const ChartInscriptions: React.FC = () => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (chartRef.current) {
      // Détruire le graphique précédent s'il existe
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }

      const ctx = chartRef.current.getContext('2d');
      if (ctx) {
        chartInstance.current = new Chart(ctx, {
          type: 'line',
          data: {
            labels: donneesInscriptionsParMois.map(d => d.mois),
            datasets: [{
              label: 'Inscriptions',
              data: donneesInscriptionsParMois.map(d => d.inscriptions),
              borderColor: theme.primary,
              backgroundColor: 'rgba(0, 45, 98, 0.05)',
              borderWidth: 3,
              pointBackgroundColor: theme.primary,
              pointBorderColor: '#fff',
              pointBorderWidth: 2,
              pointRadius: 5,
              pointHoverRadius: 7,
              tension: 0.3,
              fill: true
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false,
              },
              tooltip: {
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                titleColor: theme.secondary,
                bodyColor: theme.primary,
                borderColor: 'rgba(0, 0, 0, 0.1)',
                borderWidth: 1,
                padding: 10,
                cornerRadius: 10,
                displayColors: false,
                callbacks: {
                  title: (items) => {
                    if (items.length > 0) {
                      return `${items[0].label}`;
                    }
                    return '';
                  },
                  label: (context) => {
                    return `Inscriptions: ${context.raw}`;
                  }
                }
              }
            },
            scales: {
              x: {
                grid: {
                  display: false,
                },
                ticks: {
                  color: theme.lightText,
                  font: {
                    size: 10
                  }
                }
              },
              y: {
                beginAtZero: true,
                grid: {
                  borderDash: [2, 2],
                  drawBorder: false,
                  color: 'rgba(0, 0, 0, 0.05)'
                },
                ticks: {
                  color: theme.lightText,
                  font: {
                    size: 10
                  }
                }
              }
            }
          }
        });
      }
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="bg-white rounded-xl shadow-md p-5 h-80"
      whileHover={{ boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)' }}
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-gray-700 font-semibold">Inscriptions par mois</h3>
        <div className="flex items-center">
          <span className="inline-block w-3 h-3 rounded-full mr-1" style={{ backgroundColor: theme.primary }}></span>
          <span className="text-xs text-gray-500">2025</span>
        </div>
      </div>
      <div className="h-60">
        <canvas ref={chartRef}></canvas>
      </div>
    </motion.div>
  );
};

export default ChartInscriptions;
