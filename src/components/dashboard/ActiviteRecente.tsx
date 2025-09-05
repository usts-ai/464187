import React from 'react';
import { motion } from 'framer-motion';
import { theme } from '../../data/mockData';

const activites = [
  {
    id: 'act-001',
    type: 'inscription',
    message: 'Philippe Moreau a inscrit 2 collaborateurs à la formation "Finance d\'entreprise avancée"',
    date: '2025-09-03T10:25:00',
    icon: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
    iconBg: '#FFC107'
  },
  {
    id: 'act-002',
    type: 'paiement',
    message: 'Le paiement pour la formation "Analyse des risques bancaires" a été confirmé',
    date: '2025-09-02T15:45:00',
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    iconBg: '#4CAF50'
  },
  {
    id: 'act-003',
    type: 'annulation',
    message: 'La participation de François Petit à la formation "Conformité et réglementation bancaire" a été annulée',
    date: '2025-09-01T11:10:00',
    icon: 'M6 18L18 6M6 6l12 12',
    iconBg: '#F44336'
  },
  {
    id: 'act-004',
    type: 'commentaire',
    message: 'Catherine Leroy a laissé un commentaire sur la formation "Gestion de portefeuille et stratégies d\'investissement"',
    date: '2025-08-31T16:30:00',
    icon: 'M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z',
    iconBg: '#2196F3'
  }
];

const ActiviteRecente: React.FC = () => {
  const formatDate = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return "Aujourd'hui, " + date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    } else if (diffDays === 1) {
      return "Hier, " + date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    } else {
      return date.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) + ", " + 
             date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="bg-white rounded-xl shadow-md p-5"
      whileHover={{ boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)' }}
    >
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-gray-700 font-semibold">Activité récente</h3>
        <button 
          className="text-xs font-medium px-3 py-1 rounded-lg transition-colors duration-300"
          style={{ backgroundColor: `${theme.primary}10`, color: theme.primary }}
        >
          Tout voir
        </button>
      </div>

      <div className="relative">
        {/* Ligne verticale pour la timeline */}
        <div className="absolute left-4 top-1 bottom-1 w-0.5 bg-gray-200 z-0"></div>

        <div className="space-y-5">
          {activites.map((activite, index) => (
            <motion.div 
              key={activite.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 * index }}
              className="flex"
            >
              <div className="relative z-10">
                <div 
                  className="w-8 h-8 rounded-full flex items-center justify-center" 
                  style={{ backgroundColor: activite.iconBg }}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={activite.icon} />
                  </svg>
                </div>
              </div>
              <motion.div 
                className="ml-4 bg-gray-50 rounded-lg p-3 flex-1"
                whileHover={{ scale: 1.02, backgroundColor: '#f9fafb' }}
              >
                <p className="text-sm mb-1">{activite.message}</p>
                <p className="text-xs text-gray-500">{formatDate(activite.date)}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ActiviteRecente;
