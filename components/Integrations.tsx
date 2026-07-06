'use client';

import { motion } from 'framer-motion';
import {
  Slack,
  Cloud,
  Calendar,
} from 'lucide-react';
import { SiApple, SiGoogle } from "react-icons/si";
import { FaMicrosoft } from "react-icons/fa";

export default function Integrations() {
  // Define integrations with proper company colors
  const integrations = [
    { name: 'Slack', icon: Slack, color: 'text-[#4A154B]', isLucide: true },
    { name: 'Salesforce', icon: Cloud, color: 'text-[#00A1E0]', isLucide: true },
    { name: 'Microsoft', icon: FaMicrosoft, color: 'text-[#00A4EF]', isLucide: false },
    { name: 'Google', icon: SiGoogle, color: 'text-[#4285F4]', isLucide: false },
    { name: 'Calendar', icon: Calendar, color: 'text-[#EA4335]', isLucide: true },
    { name: 'Apple', icon: SiApple, color: 'text-gray-800', isLucide: false },
  ];

  // Duplicate for seamless loop
  const duplicatedIntegrations = [...integrations, ...integrations];

  return (
    <section className="py-8 md:py-16 lg:py-20 overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8 sm:mb-12 md:mb-16 text-center">
          <motion.h2
            className="mb-3 sm:mb-4 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 leading-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            Integrations for{' '}
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Every Workflow
            </span>
          </motion.h2>
          <motion.p
            className="mx-auto max-w-3xl text-base sm:text-lg md:text-xl text-gray-600 px-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Streamline your workflows with connected integrations—more than 900 of them. Wherever
            you need contracts to work, they do.
          </motion.p>
        </div>

        {/* Infinite Scrolling Row */}
        <div className="relative">
          {/* Scrolling Container */}
          <motion.div
            className="flex gap-3 sm:gap-4 md:gap-6"
            animate={{
              x: [0, -50 * integrations.length], // Move by total width of one set
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 40,
                ease: 'linear',
              },
            }}
          >
            {duplicatedIntegrations.map((integration, index) => {
              const Icon = integration.icon;
              return (
                <motion.div
                  key={`${integration.name}-${index}`}
                  className="flex-shrink-0"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="flex h-24 w-32 sm:h-28 sm:w-40 md:h-32 md:w-48 items-center justify-center rounded-xl sm:rounded-2xl border-2 border-gray-200 bg-white p-3 sm:p-4 md:p-6 shadow-md transition-all duration-300 hover:border-purple-300 hover:shadow-xl">
                    <div className="text-center">
                      <Icon 
                        className={`mx-auto mb-2 sm:mb-3 h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 ${integration.color}`} 
                        {...(integration.isLucide ? { strokeWidth: 1.5 } : {})}
                      />
                      <p className="text-xs sm:text-sm font-semibold text-gray-700">{integration.name}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Stats or CTA */}
        <motion.div
          className="mt-8 sm:mt-12 md:mt-16 text-center px-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <p className="text-base sm:text-lg md:text-xl font-semibold text-gray-700">
            <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              900+ Integrations
            </span>{' '}
            • Connecting your favorite tools seamlessly
          </p>
        </motion.div>
      </div>
    </section>
  );
}