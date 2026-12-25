"use client";

import { initializePaddle, type Paddle } from "@paddle/paddle-js";

let paddlePromise: Promise<Paddle | undefined> | null = null;

export function getPaddleInstance(): Promise<Paddle | undefined> {
  const token = process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN;
  if (!token) return Promise.resolve(undefined);

  if (!paddlePromise) {
    const environment =
      process.env.NEXT_PUBLIC_PADDLE_ENV === "production"
        ? "production"
        : "sandbox";

    paddlePromise = initializePaddle({
      environment,
      token,
    });
  }
  return paddlePromise;
}

export function getPaddlePriceId(envKey: string): string | undefined {
  const map: Record<string, string | undefined> = {
    NEXT_PUBLIC_PADDLE_PRICE_SAAS: process.env.NEXT_PUBLIC_PADDLE_PRICE_SAAS,
    NEXT_PUBLIC_PADDLE_PRICE_COMMERCE:
      process.env.NEXT_PUBLIC_PADDLE_PRICE_COMMERCE,
    NEXT_PUBLIC_PADDLE_PRICE_CLOUD: process.env.NEXT_PUBLIC_PADDLE_PRICE_CLOUD,
    NEXT_PUBLIC_PADDLE_PRICE_SEO: process.env.NEXT_PUBLIC_PADDLE_PRICE_SEO,
  };
  return map[envKey];
}
