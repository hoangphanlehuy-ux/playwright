// Stub: saucedemo demo has no DB. Kept per SA reference architecture (helpers/db-helper).
// Real project would expose query/seed/cleanup here.
export async function query<T = unknown>(_sql: string, _params: unknown[] = []): Promise<T[]> {
  throw new Error('db-helper.query is a stub — no DB configured in demo');
}
