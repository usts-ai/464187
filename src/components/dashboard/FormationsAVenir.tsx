import React from 'react';
import { motion } from 'framer-motion';
import { formations, theme } from '../../data/mockData';

const FormationsAVenir: React.FC = () => {
  // Filtrer les formations à venir (dates futures)
  const formationsAVenir = formations
    .filter(formation => new Date(formation.date) > new Date())
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    .slice(0, 4); // Limiter à 4 formations

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      className="bg-white rounded-xl shadow-md p-5"
      whileHover={{ boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)' }}
    >
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-gray-700 font-semibold">Formations à venir</h3>
        <button 
          className="text-xs font-medium px-3 py-1 rounded-lg transition-colors duration-300"
          style={{ backgroundColor: `${theme.primary}10`, color: theme.primary }}
        >
          Voir tout
        </button>
      </div>

      <div className="space-y-4">
        {formationsAVenir.map((formation, index) => {
          // Calculer le pourcentage de places restantes
          const placesRestantesPourcentage = Math.round((formation.placesRestantes / formation.places) * 100);
          const progressColor = 
            placesRestantesPourcentage > 50 ? '#4CAF50' : 
            placesRestantesPourcentage > 20 ? '#FFC107' : 
            '#F44336';

          // Formater la date
          const dateFormation = new Date(formation.date);
          const dateFormatee = dateFormation.toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
          });

          return (
            <motion.div 
              key={formation.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors duration-300 cursor-pointer"
              whileHover={{ scale: 1.02 }}
            >
              <div className="flex items-start">
                <img 
                  src={formation.image} 
                  alt={formation.titre} 
                  className="w-12 h-12 rounded-lg object-cover mr-4"
                />
                <div className="flex-1">
                  <h4 className="text-sm font-medium mb-1">{formation.titre}</h4>
                  <div className="flex items-center text-xs text-gray-500 mb-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {dateFormatee}
                    <span className="mx-2">•</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {formation.heureDebut} - {formation.heureFin}
                    <span className="mx-2">•</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {formation.lieu}
                  </div>
                  <div className="relative pt-1">
                    <div className="flex items-center justify-between mb-1">
                      <div className="text-xs text-gray-600">
                        Places disponibles: {formation.placesRestantes}/{formation.places}
                      </div>
                      <div className="text-xs font-semibold" style={{ color: progressColor }}>
                        {placesRestantesPourcentage}%
                      </div>
                    </div>
                    <div className="overflow-hidden h-1 text-xs flex rounded bg-gray-200">
                      <div 
                        style={{ 
                          width: `${placesRestantesPourcentage}%`,
                          backgroundColor: progressColor 
                        }} 
                        className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center transition-all duration-500"
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}

        {formationsAVenir.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            Aucune formation à venir
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default FormationsAVenir;
