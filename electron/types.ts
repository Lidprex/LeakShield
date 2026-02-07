declare global {
  interface Window {
    electron: {
      readFile: (filePath: string) => Promise<{ success: boolean; data?: string; error?: string }>;
      platform: string;
      version: string;
    };
    app: {
      isDev: boolean;
    };
  }
}

export {};
