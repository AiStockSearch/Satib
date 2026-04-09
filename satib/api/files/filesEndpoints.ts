export function getFilesUploadPath(): string {
  // Contract is confirmed in FU-0. Keep the default stable and overrideable via deps in `createFilesApi`.
  return '/files/upload';
}

