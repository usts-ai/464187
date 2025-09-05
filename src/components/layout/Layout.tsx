import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from './Header';
import Sidebar from './Sidebar';
import Dashboard from '../../pages/Dashboard';

const Layout: React.FC = () => {
  const [activePage, setActivePage] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="flex">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
        
        <motion.div 
          className="flex-1 ml-0 md:ml-60 pt-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {activePage === 'dashboard' && <Dashboard />}
          {activePage !== 'dashboard' && (
            <div className="flex items-center justify-center h-96">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="bg-white p-8 rounded-lg shadow-lg text-center"
              >
                <h3 className="text-xl font-medium mb-3">Page en construction</h3>
                <p className="text-gray-600 mb-4">
                  La page "{activePage}" est actuellement en cours de développement.
                </p>
                <button 
                  className="px-4 py-2 rounded-lg text-white"
                  style={{ backgroundColor: '#002D62' }}
                  onClick={() => setActivePage('dashboard')}
                >
                  Retourner au tableau de bord
                </button>
              </motion.div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Layout;
