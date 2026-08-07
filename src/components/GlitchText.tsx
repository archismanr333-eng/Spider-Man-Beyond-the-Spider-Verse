import React, { useState, useEffect, useCallback, useRef } from "react";

interface GlitchTextProps {
  text: string;
  className?: string;
  triggerInterval?: number; // How often to periodically glitch (in milliseconds)
  glitchDuration?: number;   // Duration of the scramble effect (in milliseconds)
  charSpeed?: number;        // Speed of randomization steps (in milliseconds)
  hoverTrigger?: boolean;    // If true, trigger a glitch on hover
  onlyScrambleOnTrigger?: boolean; // If true, only glitches when triggered, no loop
  id?: string;
}

const GLITCH_CHARS = "ABCDEF0123456789X⚡//_▲▼■□▰▱◆◇○●★☆☠☣☢☣⚙◇◆";

export const GlitchText: React.FC<GlitchTextProps> = ({
  text,
  className = "",
  triggerInterval = 6000,
  glitchDuration = 800,
  charSpeed = 30,
  hoverTrigger = true,
  onlyScrambleOnTrigger = false,
  id,
}) => {
  const [displayText, setDisplayText] = useState(text);
  const [isGlitching, setIsGlitching] = useState(false);
  const animationRef = useRef<number | null>(null);
  const hoverActive = useRef(false);

  // Scramble execution function
  const startScramble = useCallback(() => {
    if (isGlitching) return;
    setIsGlitching(true);

    const originalLength = text.length;
    let iteration = 0;
    const maxIterations = Math.max(10, Math.floor(glitchDuration / charSpeed));

    const scrambleInterval = setInterval(() => {
      setDisplayText(() => {
        return text
          .split("")
          .map((char, index) => {
            // Keep spaces intact to protect word layouts
            if (char === " ") return " ";

            // Scramble formula: scramble more aggressively at the beginning, resolve character by character
            const progress = iteration / maxIterations;
            const threshold = originalLength * progress;

            if (index < threshold) {
              return text[index]; // Resolved original character
            }

            // Return a random glitch character with a certain probability
            if (Math.random() < 0.35) {
              return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
            }
            
            return char;
          })
          .join("");
      });

      iteration++;

      if (iteration >= maxIterations) {
        clearInterval(scrambleInterval);
        setDisplayText(text);
        setIsGlitching(false);
      }
    }, charSpeed);

    return () => clearInterval(scrambleInterval);
  }, [text, glitchDuration, charSpeed, isGlitching]);

  // Handle periodic random glitches
  useEffect(() => {
    // Keep target text updated if parent prop text changes
    setDisplayText(text);
  }, [text]);

  useEffect(() => {
    if (onlyScrambleOnTrigger) return;

    // Set up a random offset to prevent all GlitchText components on the page from pulsating in sync
    const randomDelay = Math.random() * 2000;
    let timeoutId: NodeJS.Timeout;
    let intervalId: NodeJS.Timeout;

    timeoutId = setTimeout(() => {
      // Direct trigger
      startScramble();

      // Setup exact recurring loop
      intervalId = setInterval(() => {
        if (!hoverActive.current) {
          startScramble();
        }
      }, triggerInterval + Math.random() * 2000); // Add randomized variance for organic feeling
    }, randomDelay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [startScramble, triggerInterval, onlyScrambleOnTrigger]);

  const handleMouseEnter = () => {
    if (hoverTrigger) {
      hoverActive.current = true;
      startScramble();
    }
  };

  const handleMouseLeave = () => {
    hoverActive.current = false;
  };

  return (
    <span
      id={id}
      className={`${className} inline-block font-sans select-none`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {displayText}
    </span>
  );
};

export default GlitchText;
