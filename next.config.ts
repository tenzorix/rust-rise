import type { NextConfig } from "next";
import type { Configuration } from "webpack";

const nextConfig: NextConfig = {
    reactStrictMode: true,
    images: {
        domains: [""], // images url
    },
    webpack: (config: Configuration): Configuration => {
        config.module?.rules?.push({
            test: /\.svg$/i,
            use: ["@svgr/webpack"],
        });
        return config;
    },
};

export default nextConfig;
