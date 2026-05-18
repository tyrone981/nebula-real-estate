"use client";

import { useCallback, useState, useEffect } from "react";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import type { Engine } from "tsparticles-engine";

export default function ParticlesBackground() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const particlesInit = useCallback(async (engine: Engine) => {
    await loadFull(engine);
  }, []);

  if (!isMounted) {
    return null;
  }

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      className="absolute inset-0 -z-10"
      options={{
        background: {
          color: "#ffffff",
        },
        fpsLimit: 60,
        particles: {
          number: {
            value: 90,
            density: { enable: true, area: 1200 },
          },
          color: {
            value: "#87ceeb",
          },
          links: {
            enable: true,
            color: "#87ceeb",
            distance: 180,
            opacity: 0.25,
            width: 1,
          },
          move: {
            enable: true,
            speed: 2,
            direction: "none",
            random: true,
            straight: false,
            outModes: {
              default: "bounce",
            },
          },
          size: {
            value: { min: 1, max: 3 },
            random: { enable: true, minimumValue: 1 },
          },
          opacity: {
            value: 0.75,
            random: { enable: true, minimumValue: 0.3 },
          },
          twinkle: {
            particles: {
              enable: true,
              frequency: 0.4,
              opacity: 1,
            },
          },
        },
        detectRetina: true,
        interactivity: {
          events: {
            onHover: {
              enable: true,
              mode: "bubble",
            },
            onClick: {
              enable: true,
              mode: "push",
            },
            resize: true,
          },
          modes: {
            bubble: {
              distance: 220,
              size: 6,
              duration: 2,
              opacity: 1,
            },
            push: {
              quantity: 4,
            },
          },
        },
      }}
    />
  );
}