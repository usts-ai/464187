import React from 'react';
import { motion } from 'framer-motion';
import { theme, statistiquesGlobales } from '../data/mockData';
import StatCard from '../components/dashboard/StatCard';
import ChartInscriptions from '../components/dashboard/ChartInscriptions';
import ChartFormations from '../components/dashboard/ChartFormations';
import FormationsAVenir from '../components/dashboard/FormationsAVenir';
import ActiviteRecente from '../components/dashboard/ActiviteRecente';

const Dashboard: React.FC = () => {
  // Données pour les cartes de statistiques
  const statCards = [
    {
      title: 'Total Formations',
      value: statistiquesGlobales.totalFormations,
      icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253',
      color: theme.primary,
      trend: { value: 12, isPositive: true },
    },
    {
      title: 'Inscriptions en cours',
      value: statistiquesGlobales.inscriptionsEnCours,
      icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01',
      color: theme.accent,
      trend: { value: 5, isPositive: true },
    },
    {
      title: 'Formations à venir',
      value: statistiquesGlobales.formationsAVenir,
      icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
      color: '#4CAF50',
      trend: { value: 8, isPositive: true },
    },
    {
      title: 'Taux de remplissage',
      value: statistiquesGlobales.tauxRemplissage,
      icon: 'M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z',
      color: '#FFC107',
      trend: { value: 3, isPositive: true },
    }
  ];

  // Animation des conteneurs
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <motion.div 
      className="flex-1 p-6 md:p-8 overflow-y-auto"
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      <div className="mb-8">
        <motion.h2 
          className="text-2xl font-semibold mb-2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Tableau de bord
        </motion.h2>
        <motion.p 
          className="text-gray-500"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Bienvenue dans votre espace Responsable Formation.
        </motion.p>
      </div>

      {/* Cartes statistiques */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card, index) => (
          <StatCard
            key={card.title}
            title={card.title}
            value={card.value}
            icon={card.icon}
            color={card.color}
            trend={card.trend}
            delay={0.1 + index * 0.1}
          />
        ))}
      </div>

      {/* Section graphiques */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <div className="lg:col-span-2">
          <ChartInscriptions />
        </div>
        <div>
          <ChartFormations />
        </div>
      </div>

      {/* Section formations et activités */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FormationsAVenir />
        <ActiviteRecente />
      </div>
      
      {/* Bouton flottant pour l'aide */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ 
          type: "spring", 
          stiffness: 260, 
          damping: 20,
          delay: 1 
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-12 h-12 rounded-full shadow-lg flex items-center justify-center z-50"
        style={{ backgroundColor: theme.primary }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </motion.button>
    </motion.div>
  );
};

export default Dashboard;
