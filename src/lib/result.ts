// Errors are values: callers must check `result.ok` and handle the `error` variant. The `error` variant is not thrown, so it can be used in contexts where exceptions are not allowed (e.g., top-level await, async iterators, etc.).
export type Result<T, E> = 
  | { ok: true; data: T } 
  | { ok: false; error: E };  

export function ok<T>(data: T): Result<T, never> {
  return { ok: true, data };
}

export function err<E>(error: E): Result<never, E> {
  return  { ok: false, error };
}
