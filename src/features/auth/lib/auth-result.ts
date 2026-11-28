export type AuthResult = {
  ok: boolean;
  message?: string;
  errors?: Record<string, string>;
};
