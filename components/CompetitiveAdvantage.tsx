'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Target, Brain, Shield, Activity, Dumbbell, MessageSquare } from 'lucide-react';
import Card from './ui/Card';

const CompetitiveAdvantage: React.FC = () => {
  const differences = [
    {
      icon: Target,
      title: 'Your own baseline',
      description: 'Readiness compares today\'s HRV, resting heart rate, sleep and recent training with your own last 28 days.',
      color: 'from-indigo-500 to-blue-500',
    },
    {
      icon: Activity,
      title: 'Muscle-by-muscle recovery',
      description: 'The planner tracks each muscle from the last 10 days of logged exercises and how sore you say it is.',
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Brain,
      title: 'Code does the math',
      description: 'Training load, readiness and progression are computed by fixed formulas. The AI plans from those numbers and does not make them up.',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Shield,
      title: 'Injury-aware plans',
      description: 'Tell it about an injury and it leaves out the movements that conflict, then picks other exercises for the same muscle.',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Dumbbell,
      title: 'Progression by effort',
      description: 'How many reps you had left after each exercise sets the weight or reps for next time.',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: MessageSquare,
      title: 'A coach that knows your data',
      description: 'Ask a question in chat and the answer draws on your profile, your metrics and a reviewed knowledge base.',
      color: 'from-teal-500 to-cyan-500',
    },
  ];

  return (
    <section id="competitive-advantage" className="section-padding bg-white">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What Makes It <span className="gradient-text">Different</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            It reads your Apple Health data and turns it into one decision: what to train today.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differences.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} className="p-6">
                <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CompetitiveAdvantage;
