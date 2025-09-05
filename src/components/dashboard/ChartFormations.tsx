import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Chart from 'chart.js/auto';
import { donneesFormationsParCategorie, theme } from '../../data/mockData';

const ChartFormations: React.FC = () => {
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
        // Couleurs pour le graphique
        const colors = [
          theme.primary,
          theme.accent,
          '#4CAF50',
          '#FFC107',
          '#9C27B0'
        ];

        chartInstance.current = new Chart(ctx, {
          type: 'doughnut',
          data: {
            labels: donneesFormationsParCategorie.map(d => d.categorie),
            datasets: [{
              data: donneesFormationsParCategorie.map(d => d.nombre),
              backgroundColor: colors,
              borderColor: '#ffffff',
              borderWidth: 2,
              hoverOffset: 8
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '65%',
            plugins: {
              legend: {
                position: 'bottom',
                labels: {
                  usePointStyle: true,
                  pointStyle: 'circle',
                  padding: 15,
                  font: {
                    size: 11
                  }
                }
              },
              tooltip: {
                backgroundColor: 'rgba(255, 255, 255, 0.9)',
                titleColor: theme.secondary,
                bodyColor: theme.primary,
                borderColor: 'rgba(0, 0, 0, 0.1)',
                borderWidth: 1,
                padding: 10,
                cornerRadius: 10,
                displayColors: true,
                callbacks: {
                  title: (items) => {
                    if (items.length > 0) {
                      return `${items[0].label}`;
                    }
                    return '';
                  },
                  label: (context) => {
                    return ` ${context.raw} formations`;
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
      transition={{ duration: 0.5, delay: 0.3 }}
      className="bg-white rounded-xl shadow-md p-5"
      whileHover={{ boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)' }}
    >
      <h3 className="text-gray-700 font-semibold mb-4">Formations par catégorie</h3>
      <div className="h-60 relative">
        <canvas ref={chartRef}></canvas>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
          <div className="text-2xl font-bold" style={{ color: theme.primary }}>{donneesFormationsParCategorie.reduce((acc, curr) => acc + curr.nombre, 0)}</div>
          <div className="text-xs text-gray-500">Total</div>
        </div>
      </div>
    </motion.div>
  );
};

export default ChartFormations;
