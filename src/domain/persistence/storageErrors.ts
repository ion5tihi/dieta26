export type StorageErrorCode =
  | 'unavailable'
  | 'read_failed'
  | 'write_failed'
  | 'clear_failed'
  | 'invalid_json'
  | 'invalid_envelope'
  | 'unsupported_legacy_version'
  | 'future_version';

export class ShoppingStorageError extends Error {
  readonly code: StorageErrorCode;

  constructor(code: StorageErrorCode, message: string) {
    super(message);
    this.name = 'ShoppingStorageError';
    this.code = code;
  }
}
