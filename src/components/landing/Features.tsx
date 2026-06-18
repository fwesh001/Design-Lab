'use client';

import { IdCard, Scissors, Layers } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: IdCard,
      title: 'Passport Studio',
      description: 'Create perfect ID photos with automatic cropping, lighting, and custom dimensions.',
    },
    {
      icon: Scissors,
      title: 'Background Removal',
      description: 'Remove backgrounds instantly with AI-powered precision in one click.',
    },
    {
      icon: Layers,
      title: 'Background Change',
      description: 'Swap scenes effortlessly with our intelligent background replacement.',
    },
  ];

  return (
    <section id="features" className="w-full bg-neutral-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
            Powerful Features, Simple Design
          </h2>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            Every tool you need to create professional designs, right at your fingertips.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group rounded-lg border border-neutral-200 bg-white p-8 hover:border-primary-500 hover:shadow-lg transition-all duration-300"
              >
                {/* Icon */}
                <div className="mb-4 inline-flex rounded-lg bg-primary-100 p-3 text-primary-600 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                  <Icon className="h-6 w-6" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
