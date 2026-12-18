export const DEFAULT_LIMIT = 20;
export const MAX_LIMIT = 100;

export interface Page {
  limit: number;
  offset: number;
}

export function paginate(page: number, limit: number): Page {
  return { limit, offset: page * limit };
}
