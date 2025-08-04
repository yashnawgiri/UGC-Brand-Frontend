module.exports = {
    reactStrictMode: true,
    // This loads environment variables automatically
    // load images from all domains
    images: {
        remotePatterns: [
            {
                protocol: "https",
                hostname: "**",
            },
            {
                protocol: "http",
                hostname: "**",
            },
        ],
    },
    // Disable ESLint during build (temporary for development)
    eslint: {
        ignoreDuringBuilds: true,
    },
    typescript: {
        ignoreBuildErrors: true,
    },
};
