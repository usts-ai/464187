import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { theme, notifications } from '../../data/mockData';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadNotifications = notifications.filter(n => !n.lue).length;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header 
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <img 
              src="https://images.pexels.com/photos/5849561/pexels-photo-5849561.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
              alt="First Finance Logo" 
              className="h-10 w-10 rounded-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="ml-3"
          >
            <h1 className="text-lg md:text-xl font-semibold" style={{ color: theme.primary }}>
              First Finance
            </h1>
            <p className="text-xs md:text-sm font-light" style={{ color: theme.secondary }}>
              Espace Responsable Formation
            </p>
          </motion.div>
        </div>
        
        <div className="flex items-center">
          <div className="relative">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-full relative"
              style={{ backgroundColor: theme.lightBackground }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {unreadNotifications}
                </span>
              )}
            </motion.button>
            
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-xl z-50 overflow-hidden"
                style={{ maxHeight: '400px', overflowY: 'auto' }}
              >
                <div className="p-3 border-b" style={{ backgroundColor: theme.lightBackground }}>
                  <h3 className="font-medium text-sm">Notifications</h3>
                </div>
                <div>
                  {notifications.length > 0 ? (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className={`p-3 border-b hover:bg-gray-50 cursor-pointer ${!notif.lue ? 'bg-blue-50' : ''}`}
                      >
                        <div className="flex items-start">
                          <div className={`mr-3 mt-1 p-1 rounded-full ${notif.type === 'success' ? 'bg-green-100' : notif.type === 'error' ? 'bg-red-100' : notif.type === 'warning' ? 'bg-yellow-100' : 'bg-blue-100'}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke={notif.type === 'success' ? 'green' : notif.type === 'error' ? 'red' : notif.type === 'warning' ? 'orange' : 'blue'}>
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-sm font-medium">{notif.titre}</p>
                            <p className="text-xs text-gray-500 mt-1">{notif.message}</p>
                            <p className="text-xs text-gray-400 mt-1">
                              {new Date(notif.date).toLocaleDateString('fr-FR', {
                                day: 'numeric',
                                month: 'short',
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="p-4 text-center text-gray-500">Aucune notification</div>
                  )}
                </div>
                <div className="p-2 text-center border-t">
                  <button className="text-xs text-blue-500 hover:underline">
                    Marquer tout comme lu
                  </button>
                </div>
              </motion.div>
            )}
          </div>
          
          <div className="ml-4 flex items-center">
            <div className="mr-3 hidden md:block">
              <p className="text-sm font-medium" style={{ color: theme.text }}>Philippe Moreau</p>
              <p className="text-xs" style={{ color: theme.lightText }}>Responsable Formation</p>
            </div>
            <motion.img
              whileHover={{ scale: 1.05 }}
              src="https://images.pexels.com/photos/5792641/pexels-photo-5792641.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              alt="Profil"
              className="h-10 w-10 rounded-full object-cover cursor-pointer border-2"
              style={{ borderColor: theme.primary }}
            />
          </div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
