'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Watch, Dumbbell, Calendar } from 'lucide-react';
import Card from './ui/Card';

const Market: React.FC = () => {
  const audiences = [
    {
      name: 'Apple Watch owners',
      description: 'You already collect sleep, heart rate and HRV data, and want it to tell you something useful.',
      icon: Watch,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'People who train regularly',
      description: 'You want today\'s session to account for what you trained recently and how recovered you are.',
      icon: Dumbbell,
      color: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Busy schedules',
      description: 'You want a specific workout that fits the time you have, without planning it yourself.',
      icon: Calendar,
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <section id="market" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Who It&apos;s <span className="gradient-text">For</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Health Pulse AI is an early-stage project, built first for people who train and wear an Apple Watch.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {audiences.map((audience) => {
            const Icon = audience.icon;
            return (
              <Card key={audience.name} className="p-6 text-center">
                <div className={`w-16 h-16 bg-gradient-to-br ${audience.color} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{audience.name}</h3>
                <p className="text-sm text-gray-600">{audience.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Market;
