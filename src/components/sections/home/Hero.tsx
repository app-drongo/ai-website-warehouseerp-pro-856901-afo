'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Play, Warehouse, BarChart3, Users, Shield } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  badge: 'New: AI-Powered Analytics',
  title: 'Streamline Your Warehouse Operations with',
  titleHighlight: 'Smart ERP Solutions',
  description:
    'Complete warehouse management system designed for small businesses. Track inventory, manage orders, and optimize operations with real-time analytics.',
  features: [
    {
      title: 'Real-time Inventory Tracking',
      description:
        'Monitor stock levels, track movements, and get instant alerts when items run low. Never run out of critical inventory again.',
      image:
        'https://images.unsplash.com/photo-1553413077-190dd305871c?q=80&w=1920&auto=format&fit=crop',
      icon: Warehouse,
    },
    {
      title: 'Automated Order Processing',
      description:
        'Streamline your order fulfillment with automated workflows. From receipt to shipping, manage everything in one place.',
      image:
        'https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?q=80&w=1920&auto=format&fit=crop',
      icon: BarChart3,
    },
    {
      title: 'Advanced Analytics Dashboard',
      description:
        'Make data-driven decisions with comprehensive reports and real-time insights into your warehouse performance.',
      image:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1920&auto=format&fit=crop',
      icon: Users,
    },
    {
      title: 'Multi-location Support',
      description:
        'Manage multiple warehouses from a single platform. Coordinate transfers and optimize inventory across all locations.',
      image:
        'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1920&auto=format&fit=crop',
      icon: Shield,
    },
  ],
  primaryCTA: 'Start Free Trial',
  secondaryCTA: 'Watch Demo',
  primaryCTAHref: '/signup',
  secondaryCTAHref: '#demo',
  imageUrl:
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1920&auto=format&fit=crop',
  imageAlt: 'Warehouse management dashboard',
  statsLabel1: 'Efficiency',
  statsValue1: '40% Increase',
  statsLabel2: 'Accuracy',
  statsValue2: '99.9% Rate',
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section id="hero" className="relative overflow-hidden bg-black">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-black to-red-950/30" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.1)_1px,transparent_1px)] [background-size:32px_32px] opacity-30" />

      <div className="relative">
        <div className="grid min-h-screen lg:grid-cols-2">
          {/* Left Content Section */}
          <div className="flex flex-col justify-center px-4 py-20 sm:px-6 lg:px-12 xl:px-16">
            <div className="max-w-xl">
              <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-sm font-medium text-red-400">
                <span className="inline-block h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
                <span data-editable="badge">{config.badge}</span>
              </div>

              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                <span data-editable="title">{config.title}</span>
                <span
                  className="block bg-gradient-to-r from-red-500 to-red-400 bg-clip-text text-transparent mt-2"
                  data-editable="titleHighlight"
                >
                  {config.titleHighlight}
                </span>
              </h1>

              <p className="mt-6 text-lg leading-relaxed text-gray-300" data-editable="description">
                {config.description}
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Button
                  size="lg"
                  className="group bg-red-600 px-8 text-base font-semibold text-white hover:bg-red-700 border-0"
                  onClick={() => navigate(config.primaryCTAHref)}
                  data-editable-href="primaryCTAHref"
                  data-href={config.primaryCTAHref}
                >
                  <span data-editable="primaryCTA">{config.primaryCTA}</span>
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-red-500/30 bg-transparent px-8 text-base font-semibold text-red-400 hover:bg-red-500/10 hover:text-red-300"
                  onClick={() => navigate(config.secondaryCTAHref)}
                  data-editable-href="secondaryCTAHref"
                  data-href={config.secondaryCTAHref}
                >
                  <Play className="mr-2 h-5 w-5" />
                  <span data-editable="secondaryCTA">{config.secondaryCTA}</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Right Image Section - Full Height */}
          <div className="relative min-h-screen">
            <div className="absolute inset-0">
              <Image
                src={config.imageUrl}
                alt={config.imageAlt}
                fill
                className="object-cover"
                priority
                data-editable-src="imageUrl"
              />
              {/* Dark overlay for better contrast */}
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/20 to-black/60" />
            </div>

            {/* Floating Stats Cards */}
            <div className="absolute left-6 top-1/4 hidden w-40 rounded-xl border border-red-500/20 bg-black/80 backdrop-blur-sm p-4 shadow-2xl lg:block">
              <p
                className="text-xs text-red-400 uppercase tracking-wide"
                data-editable="statsLabel1"
              >
                {config.statsLabel1}
              </p>
              <p className="text-lg font-bold text-white mt-1">
                <span data-editable="statsValue1">{config.statsValue1}</span>
              </p>
            </div>

            <div className="absolute left-6 bottom-1/4 hidden w-40 rounded-xl border border-red-500/20 bg-black/80 backdrop-blur-sm p-4 shadow-2xl lg:block">
              <p
                className="text-xs text-red-400 uppercase tracking-wide"
                data-editable="statsLabel2"
              >
                {config.statsLabel2}
              </p>
              <p className="text-lg font-bold text-white mt-1">
                <span data-editable="statsValue2">{config.statsValue2}</span>
              </p>
            </div>

            {/* Image Label */}
            <div className="absolute right-4 top-4 rounded-full bg-black/60 backdrop-blur-sm px-4 py-2 text-xs font-medium text-white shadow-lg">
              <span data-editable="imageAlt">{config.imageAlt}</span>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="px-4 py-20 sm:px-6 lg:px-12 xl:px-16">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Powerful Features for Your Business
              </h2>
              <p className="mt-4 text-lg text-gray-300">
                Everything you need to manage your warehouse operations efficiently
              </p>
            </div>

            <div className="space-y-16">
              {config.features.map((feature, idx) => (
                <div
                  key={idx}
                  className={`grid gap-8 lg:grid-cols-2 lg:gap-16 items-center ${
                    idx % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                  }`}
                >
                  <div className={idx % 2 === 1 ? 'lg:col-start-2' : ''}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/20">
                        <feature.icon className="h-5 w-5 text-red-400" />
                      </div>
                      <h3
                        className="text-xl font-semibold text-white"
                        data-editable={`features[${idx}].title`}
                      >
                        {feature.title}
                      </h3>
                    </div>
                    <p
                      className="text-gray-300 leading-relaxed"
                      data-editable={`features[${idx}].description`}
                    >
                      {feature.description}
                    </p>
                  </div>
                  <div className={idx % 2 === 1 ? 'lg:col-start-1' : ''}>
                    <div className="relative overflow-hidden rounded-xl border border-red-500/20 bg-gradient-to-br from-red-900/10 to-black">
                      <div className="aspect-[4/3] relative">
                        <Image
                          src={feature.image}
                          alt={feature.title}
                          fill
                          className="object-cover"
                          data-editable-src={`features[${idx}].image`}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
