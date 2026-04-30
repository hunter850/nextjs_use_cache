import type { NextConfig } from "next";
import { version } from "./package.json";

const nextConfig: NextConfig = {
    /* config options here */
    output: "standalone",
    reactCompiler: true,
    assetPrefix: "",
    cacheComponents: true,
    env: {
        NEXT_PUBLIC_APP_VERSION: version,
    },
    allowedDevOrigins: ['dev.beta.cnyes.cool'],
};

export default nextConfig;
