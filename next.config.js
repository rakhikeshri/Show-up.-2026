// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   reactStrictMode: true,
//   webpack: (config, { isServer }) => {
//     // Exclude jspdf from server-side bundle
//     if (isServer) {
//       config.externals = config.externals || []
//       config.externals.push('jspdf')
//     }
//     return config
//   },
//   async headers() {
//     return [
//       {
//         source: '/sw.js',
//         headers: [
//           {
//             key: 'Cache-Control',
//             value: 'no-store, no-cache, must-revalidate, proxy-revalidate',
//           },
//           {
//             key: 'Service-Worker-Allowed',
//             value: '/',
//           },
//         ],
//       },
//       {
//         source: '/manifest.json',
//         headers: [
//           {
//             key: 'Cache-Control',
//             value: 'no-store, no-cache, must-revalidate',
//           },
//         ],
//       },
//     ]
//   },
// }

// module.exports = nextConfig

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  output: 'export', // ✅ IMPORTANT

  webpack: (config, { isServer }) => {
    if (isServer) {
      config.externals = config.externals || []
      config.externals.push('jspdf')
    }
    return config
  },

  async headers() {
    return [
      {
        source: '/sw.js',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, proxy-revalidate',
          },
          {
            key: 'Service-Worker-Allowed',
            value: '/',
          },
        ],
      },
      {
        source: '/manifest.json',
        headers: [
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate',
          },
        ],
      },
    ]
  },
}

module.exports = nextConfig
