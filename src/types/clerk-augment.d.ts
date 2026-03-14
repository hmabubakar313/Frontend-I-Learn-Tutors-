declare module "@clerk/clerk-react" {
  // Minimal ambient typings used by this repository to satisfy TS checks
  export function useUser(): any;
  export const ClerkProvider: any;
  export interface ClerkProviderProps {
    frontendApi?: string;
    publishableKey?: string;
    children?: any;
  }
}
