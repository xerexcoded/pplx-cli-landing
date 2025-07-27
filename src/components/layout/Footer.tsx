'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Heart, Code, BookOpen } from 'lucide-react';
import { siteConfig } from '@/data/site-config';
import { cn } from '@/lib/utils';

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    project: [
      {
        label: 'GitHub Repository',
        href: siteConfig.githubUrl,
        icon: Github,
        external: true
      },
      {
        label: 'Documentation',
        href: `${siteConfig.githubUrl}#readme`,
        icon: BookOpen,
        external: true
      },
      {
        label: 'Issues & Support',
        href: `${siteConfig.githubUrl}/issues`,
        icon: ExternalLink,
        external: true
      }
    ],
    community: [
      {
        label: 'Contribute',
        href: `${siteConfig.githubUrl}/blob/main/CONTRIBUTING.md`,
        icon: Code,
        external: true
      },
      {
        label: 'License',
        href: `${siteConfig.githubUrl}/blob/main/LICENSE`,
        icon: ExternalLink,
        external: true
      },
      {
        label: 'Discussions',
        href: `${siteConfig.githubUrl}/discussions`,
        icon: ExternalLink,
        external: true
      }
    ]
  };

  return (
    <footer className={cn('bg-surface border-t border-border', className)}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <Link
                href="/"
                className="flex items-center space-x-2 group mb-4"
              >
                <div className="w-8 h-8 bg-gradient-to-tr from-blue-500 via-blue-600 to-cyan-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200 shadow-md">
                  <span className="text-white font-bold text-sm">P</span>
                </div>
                <span className="font-heading text-xl font-bold text-text-primary group-hover:text-primary transition-colors duration-200">
                  {siteConfig.title}
                </span>
              </Link>
              
              <p className="text-text-secondary mb-6 max-w-md leading-relaxed">
                {siteConfig.description}. Built with ❤️ for developers who need lightning-fast semantic search capabilities.
              </p>

              {/* Social Links */}
              <div className="flex items-center space-x-4">
                <Link
                  href={siteConfig.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    'inline-flex items-center space-x-2 px-4 py-2 rounded-lg',
                    'bg-background border border-border hover:border-primary',
                    'text-text-primary hover:text-primary transition-all duration-200',
                    'shadow-soft hover:shadow-medium hover:-translate-y-0.5'
                  )}
                >
                  <Github className="w-4 h-4" />
                  <span className="font-medium">Star on GitHub</span>
                </Link>
              </div>
            </motion.div>
          </div>

          {/* Project Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <h3 className="font-heading text-lg font-semibold text-text-primary mb-4">
                Project
              </h3>
              <ul className="space-y-3">
                {footerLinks.project.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={cn(
                        'inline-flex items-center space-x-2 text-text-secondary',
                        'hover:text-primary transition-colors duration-200 group'
                      )}
                      {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
                    >
                      <link.icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                      <span>{link.label}</span>
                      {link.external && (
                        <ExternalLink className="w-3 h-3 opacity-50" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Community Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="font-heading text-lg font-semibold text-text-primary mb-4">
                Community
              </h3>
              <ul className="space-y-3">
                {footerLinks.community.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className={cn(
                        'inline-flex items-center space-x-2 text-text-secondary',
                        'hover:text-primary transition-colors duration-200 group'
                      )}
                      {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
                    >
                      <link.icon className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                      <span>{link.label}</span>
                      {link.external && (
                        <ExternalLink className="w-3 h-3 opacity-50" />
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <motion.div
          className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-border"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 text-text-secondary text-xs sm:text-sm text-center sm:text-left">
              <span>© {currentYear} {siteConfig.author.name}</span>
              <span className="hidden sm:inline">•</span>
              <span className="flex items-center space-x-1">
                <span>Made with</span>
                <Heart className="w-4 h-4 text-red-500 fill-current" />
                <span>for the developer community</span>
              </span>
            </div>
            
            <div className="flex items-center space-x-4 sm:space-x-6 text-text-secondary text-xs sm:text-sm">
              <Link
                href={`${siteConfig.githubUrl}/blob/main/LICENSE`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors duration-200"
              >
                MIT License
              </Link>
              <Link
                href={`${siteConfig.githubUrl}/releases`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors duration-200"
              >
                Latest Release
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}