/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    // Allow embedding in Telegram iframes
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    {
                        key: 'X-Frame-Options',
                        value: 'ALLOW-FROM https://web.telegram.org',
                    },
                    {
                        key: 'Content-Security-Policy',
                        value: "frame-ancestors 'self' https://web.telegram.org https://*.telegram.org",
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
