const REQUIRED_IN_PRODUCTION = ["OPENAI_API_KEY"] as const;

export type AppConfig = {
  nodeEnv: string;
  isProduction: boolean;
  openaiApiKey: string | undefined;
};

function getEnv(key: string): string | undefined {
  const value = process.env[key];
  return value && value.length > 0 ? value : undefined;
}

export function loadConfig(): AppConfig {
  const nodeEnv = process.env.NODE_ENV ?? "development";
  const isProduction = nodeEnv === "production";

  if (isProduction) {
    for (const key of REQUIRED_IN_PRODUCTION) {
      if (!getEnv(key)) {
        throw new Error(`Missing required environment variable: ${key}`);
      }
    }
  }

  return {
    nodeEnv,
    isProduction,
    openaiApiKey: getEnv("OPENAI_API_KEY"),
  };
}
