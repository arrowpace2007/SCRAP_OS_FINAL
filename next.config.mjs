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
                        value: "default-src * data: blob: 'unsafe-inline' 'unsafe-eval'; script-src * 'unsafe-inline' 'unsafe-eval'; connect-src * 'unsafe-inline'; img-src * data: blob: 'unsafe-inline'; frame-src *; style-src * 'unsafe-inline';",
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
