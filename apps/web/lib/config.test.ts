import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { loadConfig } from "./config";

describe("loadConfig", () => {
  const originalEnv = process.env;

  beforeEach(() => {
    process.env = { ...originalEnv };
  });

  afterEach(() => {
    process.env = originalEnv;
  });

  it("loads config in development without OPENAI_API_KEY", () => {
    process.env.NODE_ENV = "development";
    delete process.env.OPENAI_API_KEY;

    const config = loadConfig();
    expect(config.nodeEnv).toBe("development");
    expect(config.isProduction).toBe(false);
    expect(config.openaiApiKey).toBeUndefined();
  });

  it("throws in production when OPENAI_API_KEY is missing", () => {
    process.env.NODE_ENV = "production";
    delete process.env.OPENAI_API_KEY;

    expect(() => loadConfig()).toThrow(
      "Missing required environment variable: OPENAI_API_KEY",
    );
  });

  it("loads OPENAI_API_KEY when set", () => {
    process.env.NODE_ENV = "development";
    process.env.OPENAI_API_KEY = "sk-test";

    const config = loadConfig();
    expect(config.openaiApiKey).toBe("sk-test");
  });
});
