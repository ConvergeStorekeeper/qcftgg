// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createPublicClient, type PublicClient } from '@polymarket/client';

let client: PublicClient | undefined;

/**
 * Shared unauthenticated Polymarket client (official SDK).
 * No credentials, wallet or signer are configured.
 */
export function getClient(): PublicClient {
  client ??= createPublicClient();
  return client;
}
