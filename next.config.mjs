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
                        value: "default-src 'self' https://*.telegram.org https://adsgram.ai; script-src 'self' 'unsafe-eval' 'unsafe-inline' https://telegram.org https://*.telegram.org https://adsgram.ai; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; frame-ancestors 'self' https://web.telegram.org https://*.telegram.org; connect-src 'self' https://adsgram.ai https://api.adsgram.ai;",
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
