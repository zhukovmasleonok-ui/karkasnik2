import type { NextConfig } from "next";

// GitHub Pages отдаёт сайт по адресу https://<логин>.github.io/<название-репозитория>/.
// Нужный префикс пути (basePath) передаёт workflow при сборке через env
// NEXT_PUBLIC_BASE_PATH — так же его видят клиентские компоненты (asset()).
// Для сайта в корне (<логин>.github.io, без папки репозитория) — префикс пустой.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  // GitHub Pages — статический хостинг без сервера оптимизации картинок
  images: { unoptimized: true },
  trailingSlash: true,
  typescript: {
    // Проверка типов при сборке: tsc проходит чисто, ошибки не должны уезжать в деплой
    ignoreBuildErrors: false,
  },
  reactStrictMode: false,
  // Dev-сервер открывают и по 127.0.0.1, и по localhost — разрешаем оба,
  // иначе Next блокирует /_next/hmr и страница грузится не полностью.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
};

export default nextConfig;
