export type FieldErrors = Record<string, string>;

export type ActionResult<T = null> =
  | { ok: true; data: T; message?: string }
  | {
      ok: false;
      message: string;
      errors?: FieldErrors;
      unauthorized?: boolean;
    };
