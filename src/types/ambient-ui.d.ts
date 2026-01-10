// Clean ambient module declarations for JS-based UI primitives and a few third-party libs
// This file provides permissive types for modules implemented in JS so the TS build can proceed.

declare module "@/components/ui/card" {
  import * as React from "react";
  export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>>;
  export const CardDescription: React.FC<
    React.HTMLAttributes<HTMLParagraphElement>
  >;
  export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>>;
}

declare module "@/components/ui/badge" {
  import * as React from "react";
  export const Badge: React.FC<
    React.HTMLAttributes<HTMLDivElement> & { variant?: string }
  >;
  export const badgeVariants: any;
}

declare module "@/components/ui/avatar" {
  import * as React from "react";
  export const Avatar: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const AvatarImage: React.FC<React.ImgHTMLAttributes<HTMLImageElement>>;
  export const AvatarFallback: React.FC<React.HTMLAttributes<HTMLDivElement>>;
}

declare module "@/components/ui/progress" {
  import * as React from "react";
  export const Progress: React.FC<
    React.HTMLAttributes<HTMLDivElement> & { value?: number }
  >;
}

declare module "@/components/ui/button" {
  import * as React from "react";
  export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: string;
    size?: string;
    asChild?: boolean;
  }
  export const Button: React.ForwardRefExoticComponent<
    ButtonProps & React.RefAttributes<HTMLButtonElement>
  >;
  export const buttonVariants: any;
}

// Fallback permissive module for other ui modules
declare module "@/components/ui/*" {
  const whatever: any;
  export default whatever;
}

// HeyGen streaming avatar (no types available in workspace)
declare module "@heygen/streaming-avatar" {
  export type StreamingAvatar = any;
  const StreamingAvatar: any;
  export default StreamingAvatar;
  export const AvatarQuality: any;
  export const StreamingEvents: any;
  export const TaskType: any;
  export const VoiceEmotion: any;
}

// Simli client (no types available)
declare module "simli-client" {
  export type SimliClient = any;
  export const SimliClient: any;
  export type SimliClientConfig = any;
  export const SimliClientConfig: any;
}
// Ambient module declarations for JS-based UI primitives
declare module "@heygen/streaming-avatar" {
  const StreamingAvatar: any;
  export default StreamingAvatar;
  export const AvatarQuality: any;
  export const StreamingEvents: any;
  export const TaskType: any;
  export const VoiceEmotion: any;
}
declare module "@/components/ui/card" {
  import * as React from "react";
  export const Card: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>>;
  export const CardDescription: React.FC<
    React.HTMLAttributes<HTMLParagraphElement>
  >;
  export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>>;
}

declare module "@/components/ui/badge" {
  import * as React from "react";
  export const Badge: React.FC<
    React.HTMLAttributes<HTMLDivElement> & { variant?: string }
  >;
  export const badgeVariants: any;
}

declare module "@/components/ui/avatar" {
  import * as React from "react";
  export const Avatar: React.FC<React.HTMLAttributes<HTMLDivElement>>;
  export const AvatarImage: React.FC<React.ImgHTMLAttributes<HTMLImageElement>>;
  export const AvatarFallback: React.FC<React.HTMLAttributes<HTMLDivElement>>;
}

// Provide permissive typing for any other ui modules under the alias
declare module "simli-client" {
  export type SimliClient = any;
  export const SimliClient: any;
  export type SimliClientConfig = any;
  export const SimliClientConfig: any;
}

declare module "@/components/ui/*" {
  const whatever: any;
  export default whatever;
}

// Third-party modules that lack types in this workspace
declare module "simli-client" {
  const SimliClient: any;
  export { SimliClient };
}

declare module "@heygen/streaming-avatar" {
  const whatever: any;
  export default whatever;
}
