import React from 'react';
import { Mail, Linkedin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-primary-900 to-health-900">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Get in Touch</h2>
        <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
          Questions, feedback, or want to follow the project? Send me a message.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="mailto:gormitansh18@gmail.com?subject=Health%20Pulse%20AI"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold bg-white text-primary-900 hover:bg-primary-50 transition-colors duration-200"
          >
            <Mail className="w-5 h-5 mr-2" />
            Email Me
          </a>
          <a
            href="https://www.linkedin.com/in/MitanshGor/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-white border-2 border-white/60 hover:bg-white/10 transition-colors duration-200"
          >
            <Linkedin className="w-5 h-5 mr-2" />
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
