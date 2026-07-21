"use client";

import React, { useRef, useEffect } from "react";
import { MotionValue, useMotionValueEvent } from "framer-motion";

interface ZondaScrollCanvasProps {
  scrollYProgress: MotionValue<number>;
  totalFrames: number;
  imageFolderPath: string;
  onLoadingProgress?: (progress: number) => void;
  onLoaded?: () => void;
}

export default function ZondaScrollCanvas({
  scrollYProgress,
  totalFrames,
  imageFolderPath,
  onLoadingProgress,
  onLoaded,
}: ZondaScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const isPreloadedRef = useRef<boolean>(false);
  const currentFrameRef = useRef<number>(0);

  // Contain scale and draw function in CSS pixels, scaled by DPR
  const drawFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[frameIndex];
    if (!img || !img.complete) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;

    // Set resolution in physical pixels
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    
    // Scale coordinate system to match CSS pixels (Retina / 4K support)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const canvasWidth = rect.width;
    const canvasHeight = rect.height;
    const imageWidth = img.naturalWidth || img.width;
    const imageHeight = img.naturalHeight || img.height;

    // Object-fit: contain mathematics in CSS pixels
    const ratio = Math.min(canvasWidth / imageWidth, canvasHeight / imageHeight);
    const w = imageWidth * ratio;
    const h = imageHeight * ratio;
    const x = (canvasWidth - w) / 2;
    const y = (canvasHeight - h) / 2;

    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    
    ctx.drawImage(img, x, y, w, h);
  };

  // Load and cache all images on mount
  useEffect(() => {
    let isCancelled = false;
    let loadedCount = 0;
    const tempImages: HTMLImageElement[] = [];

    const checkAllLoaded = () => {
      if (isCancelled) return;
      loadedCount++;
      const percent = Math.round((loadedCount / totalFrames) * 100);
      if (onLoadingProgress) {
        onLoadingProgress(percent);
      }

      if (loadedCount === totalFrames) {
        imagesRef.current = tempImages;
        isPreloadedRef.current = true;
        if (onLoaded) {
          onLoaded();
        }
        // Draw frame 0 immediately after preloading finishes
        requestAnimationFrame(() => drawFrame(0));
      }
    };

    // Preload loop
    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      const frameNum = String(i).padStart(5, "0");
      img.src = `${imageFolderPath}/${frameNum}.jpg`;
      img.onload = checkAllLoaded;
      img.onerror = () => {
        console.error(`Failed to load frame ${frameNum}`);
        checkAllLoaded();
      };
      tempImages.push(img);
    }

    return () => {
      isCancelled = true;
    };
  }, [totalFrames, imageFolderPath]);

  // Sync scrollYProgress to frame rendering
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!isPreloadedRef.current) return;
    
    // Formula: frameIndex = Math.round(scrollYProgress * (totalFrames - 1))
    const frameIndex = Math.round(latest * (totalFrames - 1));
    const normalizedFrame = Math.min(Math.max(0, frameIndex), totalFrames - 1);
    
    if (normalizedFrame !== currentFrameRef.current) {
      currentFrameRef.current = normalizedFrame;
      requestAnimationFrame(() => drawFrame(normalizedFrame));
    }
  });

  // Handle window resizing and redrawing
  useEffect(() => {
    const handleResize = () => {
      if (!isPreloadedRef.current) return;
      requestAnimationFrame(() => drawFrame(currentFrameRef.current));
    };

    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="w-full h-full flex items-center justify-center overflow-hidden bg-pagani-black">
      <canvas
        ref={canvasRef}
        className="w-full h-full block pointer-events-none"
      />
    </div>
  );
}
