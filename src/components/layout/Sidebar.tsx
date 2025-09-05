import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { theme } from '../../data/mockData';

interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'formations', label: 'Formations', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
    { id: 'calendrier', label: 'Calendrier', icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z' },
    { id: 'contacts', label: 'Contacts', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
    { id: 'panier', label: 'Panier', icon: 'M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z' }
  ];

  const sidebarVariants = {
    expanded: { width: '240px' },
    collapsed: { width: '80px' }
  };

  return (
    <motion.div 
      className="fixed left-0 top-0 h-full bg-white shadow-lg z-40 overflow-hidden pt-16"
      initial="expanded"
      animate={isCollapsed ? 'collapsed' : 'expanded'}
      variants={sidebarVariants}
      transition={{ duration: 0.3 }}
    >
      <div className="flex flex-col h-full justify-between p-4">
        <div>
          <div className="mb-8 flex justify-end">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-2 rounded-full"
              style={{ backgroundColor: theme.lightBackground }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isCollapsed ? "M13 5l7 7-7 7M5 5l7 7-7 7" : "M11 19l-7-7 7-7m8 14l-7-7 7-7"} />
              </svg>
            </motion.button>
          </div>

          <ul className="space-y-2">
            {menuItems.map((item) => (
              <motion.li 
                key={item.id}
                whileHover={{ x: 5 }}
                className={`rounded-lg cursor-pointer overflow-hidden ${activePage === item.id ? 'bg-blue-50' : 'hover:bg-gray-50'}`}
                onClick={() => setActivePage(item.id)}
              >
                <div className="flex items-center p-3">
                  <div 
                    className={`rounded-full p-2 ${activePage === item.id ? 'text-white' : 'text-gray-500'}`}
                    style={{ backgroundColor: activePage === item.id ? theme.primary : theme.lightBackground }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                    </svg>
                  </div>
                  {!isCollapsed && (
                    <motion.span 
                      className="ml-3 font-medium"
                      style={{ color: activePage === item.id ? theme.primary : theme.text }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.1 }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </div>
              </motion.li>
            ))}
          </ul>
        </div>

        <div>
          {!isCollapsed && (
            <motion.div 
              className="rounded-xl p-4 mb-4"
              style={{ backgroundColor: theme.primary }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <h3 className="text-white text-sm font-medium mb-2">Besoin d'aide ?</h3>
              <p className="text-blue-100 text-xs mb-3">Notre équipe est disponible pour vous aider avec l'espace RF.</p>
              <button 
                className="w-full py-2 px-3 bg-white text-xs font-medium rounded-lg"
                style={{ color: theme.primary }}
              >
                Contactez-nous
              </button>
            </motion.div>
          )}
          
          <motion.div 
            className="flex items-center p-4 rounded-lg" 
            whileHover={{ backgroundColor: theme.lightBackground }}
          >
            <img 
              src="https://images.pexels.com/photos/5792641/pexels-photo-5792641.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
              alt="Profil" 
              className="h-10 w-10 rounded-full object-cover"
            />
            {!isCollapsed && (
              <div className="ml-3">
                <p className="text-sm font-medium" style={{ color: theme.text }}>Philippe Moreau</p>
                <p className="text-xs" style={{ color: theme.lightText }}>Paramètres</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Sidebar;
