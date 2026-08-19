import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      {
        source: '/:locale/appointments',
        destination: '/:locale/appointment',
        permanent: false,
      },
      {
        source: '/:locale/walkin',
        destination: '/:locale/walk-in',
        permanent: false,
      },
      {
        source: '/:locale/sans-rendez-vous',
        destination: '/:locale/walk-in',
        permanent: false,
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

export default withNextIntl(nextConfig);
