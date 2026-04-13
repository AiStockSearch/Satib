export type LoggerRotationConfig = {
  maxBytes: number;
  maxFiles: number;
};

export type LoggerForensicConfig = {
  enabled: boolean;
  ttlMs: number;
};

export const DEFAULT_LOGGER_ROTATION_CONFIG: LoggerRotationConfig = {
  maxBytes: 5 * 1024 * 1024,
  maxFiles: 3,
};

export const DEFAULT_LOGGER_FORENSIC_CONFIG: LoggerForensicConfig = {
  enabled: false,
  ttlMs: 30 * 60 * 1000,
};
