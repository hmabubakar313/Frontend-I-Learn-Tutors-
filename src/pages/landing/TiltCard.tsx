import { useGSAP } from "@gsap/react";
import { Box, Paper, type SxProps } from "@mui/material";
import gsap from "gsap";
import type React from "react";
import { type HTMLAttributes, useRef } from "react";

interface TiltCardProps extends HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxTilt?: number;
  scale?: number;
  perspective?: number;
  glare?: boolean;
  sx?: SxProps;
}

export default function TiltCard({
  children,
  maxTilt = 9,
  scale = 2,
  perspective = 1400,
  sx,
  ...props
}: TiltCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!cardRef.current) return;

      const card = cardRef.current;

      gsap.set(card, {
        transformPerspective: perspective,
        transformStyle: "preserve-3d",
      });

      const rotateXTo = gsap.quickTo(card, "rotationX", {
        duration: 0.3,
        ease: "power2.out",
      });

      const rotateYTo = gsap.quickTo(card, "rotationY", {
        duration: 0.3,
        ease: "power2.out",
      });

      const scaleTo = gsap.quickTo(card, "scale", {
        duration: 0.3,
        ease: "power2.out",
      });

      const handleMouseMove = (e: MouseEvent) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * maxTilt;
        const rotateY = ((centerX - x) / centerX) * maxTilt;

        rotateXTo(-rotateX);
        rotateYTo(rotateY);
        scaleTo(scale);
      };

      const handleMouseLeave = () => {
        rotateXTo(0);
        rotateYTo(0);
        scaleTo(1);
      };

      card.addEventListener("mousemove", handleMouseMove);
      card.addEventListener("mouseleave", handleMouseLeave);

      return () => {
        card.removeEventListener("mousemove", handleMouseMove);
        card.removeEventListener("mouseleave", handleMouseLeave);
      };
    },
    { scope: containerRef },
  );

  return (
    <Box
      ref={containerRef}
      sx={{
        perspective,
        width: "100%",
      }}
      {...props}
    >
      <Paper
        ref={cardRef}
        elevation={6}
        sx={{
          position: "relative",
          overflow: "hidden",
          borderRadius: "30px",
          backdropFilter: "blur(10px)",
          boxShadow: "none",
          ...sx,
        }}
      >
        <Box
          sx={{
            position: "relative",
            zIndex: 2,
            p: 3,
            height: "100%",
          }}
        >
          {children}
        </Box>
      </Paper>
    </Box>
  );
}
