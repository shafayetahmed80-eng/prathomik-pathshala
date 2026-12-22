"use client";

import { useEffect, useRef, useState } from "react";

const fireConfetti = (opts: Record<string, unknown>) => {
  void import("canvas-confetti").then((m) => m.default(opts));
};
import {
  ArrowRight,
  Camera,
  ChevronDown,
  ChevronUp,
  Circle,
  Eraser,
  Flashlight,
  GripVertical,
  Highlighter,
  PenTool,
  Redo2,
  Square,
  Trash2,
  Undo2,
  X,
  Zap,
} from "lucide-react";
import type { SlideDeck, SlideItem } from "@/data/slidesTypes";
import type { ChimeType } from "./SlideVisualStageHost";

export interface SlideSmartMarkerOverlayProps {
  isActive: boolean;
  onClose: () => void;
  activeDeck: SlideDeck;
  currentSlide: SlideItem;
  currentSlideIndex: number;
  totalSlides: number;
  isFullscreen: boolean;
  onDrawingChange?: (drawing: boolean) => void;
  playChime: (type: ChimeType) => void;
}

type MarkerTool =
  | "pen"
  | "highlighter"
  | "laser"
  | "eraser"
  | "shape"
  | "stamp"
  | "spotlight";
type BrushSize = "fine" | "medium" | "bold";

const getPenWidth = (size: BrushSize) =>
  size === "fine" ? 2.5 : size === "medium" ? 5 : 10;

const getHighlighterWidth = (size: BrushSize) =>
  size === "fine" ? 14 : size === "medium" ? 24 : 38;

const getEraserWidth = (size: BrushSize) =>
  size === "fine" ? 16 : size === "medium" ? 28 : 44;

export default function SlideSmartMarkerOverlay({
  isActive,
  onClose,
  activeDeck,
  currentSlide,
  currentSlideIndex,
  totalSlides,
  isFullscreen,
  onDrawingChange,
  playChime,
}: SlideSmartMarkerOverlayProps) {
  const [markerTool, setMarkerTool] = useState<MarkerTool>("pen");
  const [shapeType, setShapeType] = useState<"circle" | "arrow" | "box">("circle");
  const [selectedStamp, setSelectedStamp] = useState<string>("⭐");
  const [penColor, setPenColor] = useState<string>("#ef4444");
  const [brushSize, setBrushSize] = useState<BrushSize>("medium");
  const [canUndo, setCanUndo] = useState<boolean>(false);
  const [canRedo, setCanRedo] = useState<boolean>(false);
  const [markerPopover, setMarkerPopover] = useState<
    "color" | "shape" | "stamp" | null
  >(null);

  const [isToolbarMinimized, setIsToolbarMinimized] = useState<boolean>(false);
  const [toolbarPos, setToolbarPos] = useState<{ x: number; y: number } | null>(
    null
  );
  const isDraggingToolbarRef = useRef<boolean>(false);
  const dragStartOffsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const penCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const laserCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef<boolean>(false);
  const shapeStartCoordsRef = useRef<{ x: number; y: number } | null>(null);

  const undoStackRef = useRef<ImageData[]>([]);
  const redoStackRef = useRef<ImageData[]>([]);
  const slideDrawingsRef = useRef<{ [slideKey: string]: ImageData }>({});
  const activeSlideKey = `${activeDeck.id}::${currentSlideIndex}`;
  const prevSlideKeyRef = useRef<string>(activeSlideKey);

  const laserTrailRef = useRef<Array<{ x: number; y: number; time: number }>>([]);
  const laserRafIdRef = useRef<number | null>(null);

  const updateDrawing = (next: boolean) => {
    isDrawingRef.current = next;
    onDrawingChange?.(next);
  };

  useEffect(() => {
    return () => {
      if (laserRafIdRef.current !== null) {
        cancelAnimationFrame(laserRafIdRef.current);
      }
      onDrawingChange?.(false);
    };
  }, [onDrawingChange]);

  // Synchronize drawing & laser canvas resolution with exact display pixels
  useEffect(() => {
    if (!isActive) return;
    const canvas = penCanvasRef.current;
    const laserCanvas = laserCanvasRef.current;
    if (!canvas) return;

    const syncCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const dpr = window.devicePixelRatio || 1;
        const targetW = Math.round(rect.width * dpr);
        const targetH = Math.round(rect.height * dpr);

        const oldW = canvas.width;
        const oldH = canvas.height;
        let offscreen: HTMLCanvasElement | null = null;
        if (oldW > 0 && oldH > 0) {
          offscreen = document.createElement("canvas");
          offscreen.width = oldW;
          offscreen.height = oldH;
          const offCtx = offscreen.getContext("2d");
          if (offCtx) {
            offCtx.drawImage(canvas, 0, 0);
          }
        }

        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.scale(dpr, dpr);
          if (offscreen && oldW > 0 && oldH > 0) {
            ctx.drawImage(offscreen, 0, 0, rect.width, rect.height);
          } else if (slideDrawingsRef.current[activeSlideKey]) {
            try {
              ctx.putImageData(slideDrawingsRef.current[activeSlideKey], 0, 0);
            } catch {}
          }
        }

        if (laserCanvas) {
          laserCanvas.width = targetW;
          laserCanvas.height = targetH;
          const laserCtx = laserCanvas.getContext("2d");
          if (laserCtx) {
            laserCtx.scale(dpr, dpr);
          }
        }
      }
    };

    const timer = setTimeout(syncCanvasSize, 50);
    window.addEventListener("resize", syncCanvasSize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", syncCanvasSize);
    };
  }, [isActive, isFullscreen, activeSlideKey]);

  // Slide-wise drawing persistence across slides & decks
  useEffect(() => {
    if (prevSlideKeyRef.current === activeSlideKey) return;
    const canvas = penCanvasRef.current;
    if (!canvas) {
      prevSlideKeyRef.current = activeSlideKey;
      return;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      prevSlideKeyRef.current = activeSlideKey;
      return;
    }

    try {
      slideDrawingsRef.current[prevSlideKeyRef.current] = ctx.getImageData(
        0,
        0,
        canvas.width,
        canvas.height
      );
    } catch {}

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.restore();

    if (slideDrawingsRef.current[activeSlideKey]) {
      try {
        ctx.putImageData(slideDrawingsRef.current[activeSlideKey], 0, 0);
      } catch {}
    }

    undoStackRef.current = [];
    redoStackRef.current = [];
    queueMicrotask(() => {
      setCanUndo(false);
      setCanRedo(false);
    });

    if (laserCanvasRef.current) {
      const laserCtx = laserCanvasRef.current.getContext("2d");
      if (laserCtx) {
        laserCtx.save();
        laserCtx.setTransform(1, 0, 0, 1, 0, 0);
        laserCtx.clearRect(
          0,
          0,
          laserCanvasRef.current.width,
          laserCanvasRef.current.height
        );
        laserCtx.restore();
      }
    }
    laserTrailRef.current = [];
    prevSlideKeyRef.current = activeSlideKey;
  }, [activeSlideKey]);

  // Clear spotlight or preview overlay when switching away from spotlight
  useEffect(() => {
    if (markerTool !== "spotlight" && laserCanvasRef.current) {
      const ctx = laserCanvasRef.current.getContext("2d");
      if (ctx) {
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(
          0,
          0,
          laserCanvasRef.current.width,
          laserCanvasRef.current.height
        );
        ctx.restore();
      }
    }
  }, [markerTool]);

  const startLaserLoop = () => {
    if (laserRafIdRef.current !== null) return;

    const renderLaser = () => {
      const laserCanvas = laserCanvasRef.current;
      if (!laserCanvas) {
        laserRafIdRef.current = null;
        return;
      }
      const ctx = laserCanvas.getContext("2d");
      if (!ctx) {
        laserRafIdRef.current = null;
        return;
      }

      const now = performance.now();
      laserTrailRef.current = laserTrailRef.current.filter(
        (p) => now - p.time < 650
      );

      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, laserCanvas.width, laserCanvas.height);
      ctx.restore();

      if (laserTrailRef.current.length > 0) {
        const points = laserTrailRef.current;

        for (let i = 0; i < points.length - 1; i++) {
          const p1 = points[i];
          const p2 = points[i + 1];
          const age = now - p2.time;
          const ratio = Math.max(0, 1 - age / 650);

          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(239, 68, 68, ${ratio * 0.9})`;
          ctx.lineWidth = 3 + ratio * 5;
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          ctx.shadowBlur = 12 * ratio;
          ctx.shadowColor = "#ef4444";
          ctx.stroke();
        }

        const head = points[points.length - 1];
        ctx.shadowBlur = 16;
        ctx.shadowColor = "#ef4444";

        ctx.beginPath();
        ctx.arc(head.x, head.y, 10, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(239, 68, 68, 0.35)";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(head.x, head.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = "#ef4444";
        ctx.fill();

        ctx.beginPath();
        ctx.arc(head.x, head.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = "#ffffff";
        ctx.fill();

        ctx.shadowBlur = 0;
        laserRafIdRef.current = requestAnimationFrame(renderLaser);
      } else {
        laserRafIdRef.current = null;
      }
    };

    laserRafIdRef.current = requestAnimationFrame(renderLaser);
  };

  const getCanvasCoords = (clientX: number, clientY: number) => {
    const canvas = penCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const renderShapePath = (
    ctx: CanvasRenderingContext2D,
    type: "circle" | "arrow" | "box",
    startX: number,
    startY: number,
    endX: number,
    endY: number,
    color: string,
    width: number
  ) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (type === "circle") {
      const radiusX = Math.abs(endX - startX) / 2;
      const radiusY = Math.abs(endY - startY) / 2;
      const centerX = Math.min(startX, endX) + radiusX;
      const centerY = Math.min(startY, endY) + radiusY;
      ctx.beginPath();
      ctx.ellipse(
        centerX,
        centerY,
        Math.max(1, radiusX),
        Math.max(1, radiusY),
        0,
        0,
        Math.PI * 2
      );
      ctx.stroke();
    } else if (type === "box") {
      const left = Math.min(startX, endX);
      const top = Math.min(startY, endY);
      const w = Math.abs(endX - startX);
      const h = Math.abs(endY - startY);
      ctx.beginPath();
      if (typeof ctx.roundRect === "function") {
        ctx.roundRect(left, top, w, h, 8);
      } else {
        ctx.rect(left, top, w, h);
      }
      ctx.stroke();
    } else if (type === "arrow") {
      const angle = Math.atan2(endY - startY, endX - startX);
      const headLen = Math.max(14, width * 2.8);

      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(endX, endY);
      ctx.lineTo(
        endX - headLen * Math.cos(angle - Math.PI / 6),
        endY - headLen * Math.sin(angle - Math.PI / 6)
      );
      ctx.moveTo(endX, endY);
      ctx.lineTo(
        endX - headLen * Math.cos(angle + Math.PI / 6),
        endY - headLen * Math.sin(angle + Math.PI / 6)
      );
      ctx.stroke();
    }
    ctx.restore();
  };

  const drawShapePreview = (
    startX: number,
    startY: number,
    endX: number,
    endY: number
  ) => {
    const laserCanvas = laserCanvasRef.current;
    if (!laserCanvas) return;
    const ctx = laserCanvas.getContext("2d");
    if (!ctx) return;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, laserCanvas.width, laserCanvas.height);
    ctx.restore();

    renderShapePath(
      ctx,
      shapeType,
      startX,
      startY,
      endX,
      endY,
      penColor,
      getPenWidth(brushSize)
    );
  };

  const commitShapeToCanvas = (
    startX: number,
    startY: number,
    endX: number,
    endY: number
  ) => {
    const penCanvas = penCanvasRef.current;
    if (!penCanvas) return;
    const ctx = penCanvas.getContext("2d");
    if (!ctx) return;

    try {
      const snapshot = ctx.getImageData(0, 0, penCanvas.width, penCanvas.height);
      undoStackRef.current.push(snapshot);
      if (undoStackRef.current.length > 20) undoStackRef.current.shift();
      redoStackRef.current = [];
      setCanUndo(true);
      setCanRedo(false);
    } catch {}

    renderShapePath(
      ctx,
      shapeType,
      startX,
      startY,
      endX,
      endY,
      penColor,
      getPenWidth(brushSize)
    );
  };

  const drawSpotlight = (x: number, y: number) => {
    const laserCanvas = laserCanvasRef.current;
    if (!laserCanvas) return;
    const ctx = laserCanvas.getContext("2d");
    if (!ctx) return;

    const rect = laserCanvas.getBoundingClientRect();
    const radius =
      brushSize === "fine" ? 65 : brushSize === "medium" ? 100 : 145;

    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, laserCanvas.width, laserCanvas.height);
    ctx.restore();

    ctx.save();
    ctx.fillStyle = "rgba(15, 23, 42, 0.78)";
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalCompositeOperation = "source-over";
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(56, 189, 248, 0.9)";
    ctx.lineWidth = 3.5;
    ctx.shadowBlur = 14;
    ctx.shadowColor = "#38bdf8";
    ctx.stroke();
    ctx.restore();
  };

  const exportAnnotatedSlide = () => {
    const penCanvas = penCanvasRef.current;
    const width = 1600;
    const height = 900;

    const offscreen = document.createElement("canvas");
    offscreen.width = width;
    offscreen.height = height;
    const ctx = offscreen.getContext("2d");
    if (!ctx) return;

    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    if (currentSlide.sceneType === "winter") {
      bgGrad.addColorStop(0, "#e0f2fe");
      bgGrad.addColorStop(0.5, "#f0f9ff");
      bgGrad.addColorStop(1, "#bae6fd");
    } else {
      bgGrad.addColorStop(0, "#f8fafc");
      bgGrad.addColorStop(0.5, "#ffffff");
      bgGrad.addColorStop(1, "#fdf4ff");
    }
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = "#ffffff";
    ctx.shadowColor = "rgba(0, 0, 0, 0.08)";
    ctx.shadowBlur = 24;
    ctx.beginPath();
    if (typeof ctx.roundRect === "function") {
      ctx.roundRect(60, 60, width - 120, height - 120, 24);
    } else {
      ctx.rect(60, 60, width - 120, height - 120);
    }
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 2;
    ctx.stroke();

    const headerLabel = `${activeDeck.grade} • ${activeDeck.unit}`;
    ctx.fillStyle = "#eef8f3";
    ctx.beginPath();
    if (typeof ctx.roundRect === "function") {
      ctx.roundRect(100, 95, Math.min(760, Math.max(420, headerLabel.length * 11)), 42, 21);
    } else {
      ctx.rect(100, 95, 560, 42);
    }
    ctx.fill();
    ctx.fillStyle = "#00563f";
    ctx.font = "bold 18px 'Hind Siliguri', -apple-system, sans-serif";
    ctx.fillText(headerLabel, 125, 122);

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 36px 'Hind Siliguri', -apple-system, sans-serif";
    ctx.fillText(`${currentSlide.title} • ${currentSlide.subtitle}`, 100, 185);

    if (currentSlide.content.englishText && currentSlide.content.englishText.length > 0) {
      ctx.fillStyle = "#334155";
      ctx.font = "bold 24px 'Hind Siliguri', -apple-system, sans-serif";
      currentSlide.content.englishText.slice(0, 4).forEach((line, idx) => {
        ctx.fillText(`“${line}”`, 100, 250 + idx * 46);
      });
    } else if (currentSlide.content.dialogue && currentSlide.content.dialogue.length > 0) {
      const firstSpeaker = currentSlide.content.dialogue[0].speaker;
      currentSlide.content.dialogue.slice(0, 3).forEach((d, idx) => {
        ctx.fillStyle = d.speaker === firstSpeaker ? "#d97706" : "#0284c7";
        ctx.font = "bold 22px 'Hind Siliguri', -apple-system, sans-serif";
        ctx.fillText(`${d.avatar} ${d.speaker}: ${d.text}`, 100, 260 + idx * 56);
      });
    }

    if (penCanvas) {
      ctx.drawImage(penCanvas, 0, 0, width, height);
    }

    ctx.fillStyle = "#94a3b8";
    ctx.font = "bold 16px 'Hind Siliguri', -apple-system, sans-serif";
    ctx.fillText(
      "প্রাথমিক পাঠশালা • স্মার্ট ক্লাসরুম হ্যান্ডনোট ও শিক্ষক সহায়িকা",
      100,
      height - 90
    );
    ctx.fillText(
      `স্লাইড: ${currentSlideIndex + 1}/${totalSlides}`,
      width - 240,
      height - 90
    );

    const safeId = activeDeck.id.replace(/[^a-zA-Z0-9_-]/g, "_");
    const link = document.createElement("a");
    link.download = `${safeId}_Slide_${currentSlideIndex + 1}_Handnote.png`;
    link.href = offscreen.toDataURL("image/png");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    playChime("fanfare");
  };

  const handleToolbarDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    isDraggingToolbarRef.current = true;
    const currentX = toolbarPos ? toolbarPos.x : window.innerWidth / 2 - 260;
    const currentY = toolbarPos ? toolbarPos.y : 16;
    dragStartOffsetRef.current = {
      x: e.clientX - currentX,
      y: e.clientY - currentY,
    };
  };

  const handleToolbarDragMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingToolbarRef.current) return;
    e.preventDefault();
    const newX = Math.max(
      10,
      Math.min(window.innerWidth - 300, e.clientX - dragStartOffsetRef.current.x)
    );
    const newY = Math.max(
      8,
      Math.min(window.innerHeight - 80, e.clientY - dragStartOffsetRef.current.y)
    );
    setToolbarPos({ x: newX, y: newY });
  };

  const handleToolbarDragEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDraggingToolbarRef.current) {
      isDraggingToolbarRef.current = false;
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {}
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isActive) return;
    setMarkerPopover(null);
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}

    const { x, y } = getCanvasCoords(e.clientX, e.clientY);

    if (markerTool === "spotlight") {
      drawSpotlight(x, y);
      updateDrawing(true);
      return;
    }

    if (markerTool === "stamp") {
      const canvas = penCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      try {
        const snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
        undoStackRef.current.push(snapshot);
        if (undoStackRef.current.length > 20) undoStackRef.current.shift();
        redoStackRef.current = [];
        setCanUndo(true);
        setCanRedo(false);
      } catch {}

      ctx.save();
      const fontSize =
        brushSize === "fine" ? 34 : brushSize === "medium" ? 48 : 64;
      ctx.font = `bold ${fontSize}px 'Segoe UI Emoji', 'Apple Color Emoji', 'Noto Color Emoji', sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowBlur = 8;
      ctx.shadowColor = "rgba(0, 0, 0, 0.25)";
      ctx.fillText(selectedStamp, x, y);
      ctx.restore();

      playChime("correct");
      fireConfetti({
        particleCount: 20,
        spread: 55,
        origin: {
          x: e.clientX / window.innerWidth,
          y: e.clientY / window.innerHeight,
        },
        colors: ["#f59e0b", "#10b981", "#6366f1", "#ec4899", "#38bdf8"],
      });
      return;
    }

    if (markerTool === "shape") {
      shapeStartCoordsRef.current = { x, y };
      updateDrawing(true);
      return;
    }

    if (markerTool === "laser") {
      laserTrailRef.current = [{ x, y, time: performance.now() }];
      startLaserLoop();
      updateDrawing(true);
      return;
    }

    const canvas = penCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    try {
      const snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
      undoStackRef.current.push(snapshot);
      if (undoStackRef.current.length > 20) undoStackRef.current.shift();
      redoStackRef.current = [];
      setCanUndo(true);
      setCanRedo(false);
    } catch {}

    ctx.beginPath();
    ctx.moveTo(x, y);

    if (markerTool === "eraser") {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = getEraserWidth(brushSize);
    } else if (markerTool === "highlighter") {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = penColor.length === 7 ? penColor + "55" : penColor;
      ctx.lineWidth = getHighlighterWidth(brushSize);
    } else {
      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = penColor;
      ctx.lineWidth = getPenWidth(brushSize);
    }
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    updateDrawing(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isActive) return;
    const { x, y } = getCanvasCoords(e.clientX, e.clientY);

    if (markerTool === "spotlight") {
      drawSpotlight(x, y);
      return;
    }

    if (!isDrawingRef.current) return;
    e.preventDefault();

    if (markerTool === "shape" && shapeStartCoordsRef.current) {
      drawShapePreview(
        shapeStartCoordsRef.current.x,
        shapeStartCoordsRef.current.y,
        x,
        y
      );
      return;
    }

    if (markerTool === "laser") {
      laserTrailRef.current.push({ x, y, time: performance.now() });
      startLaserLoop();
      return;
    }

    const canvas = penCanvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current && markerTool !== "shape") return;
    updateDrawing(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}

    if (markerTool === "shape" && shapeStartCoordsRef.current) {
      const { x, y } = getCanvasCoords(e.clientX, e.clientY);
      commitShapeToCanvas(
        shapeStartCoordsRef.current.x,
        shapeStartCoordsRef.current.y,
        x,
        y
      );
      shapeStartCoordsRef.current = null;

      if (laserCanvasRef.current) {
        const lCtx = laserCanvasRef.current.getContext("2d");
        if (lCtx) {
          lCtx.save();
          lCtx.setTransform(1, 0, 0, 1, 0, 0);
          lCtx.clearRect(
            0,
            0,
            laserCanvasRef.current.width,
            laserCanvasRef.current.height
          );
          lCtx.restore();
        }
      }
      playChime("click");
      return;
    }

    if (
      markerTool !== "laser" &&
      markerTool !== "spotlight" &&
      markerTool !== "stamp"
    ) {
      const ctx = penCanvasRef.current?.getContext("2d");
      if (ctx) {
        ctx.closePath();
        ctx.globalCompositeOperation = "source-over";
      }
    }
  };

  const handleUndo = () => {
    const canvas = penCanvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || undoStackRef.current.length === 0) return;

    try {
      const current = ctx.getImageData(0, 0, canvas.width, canvas.height);
      redoStackRef.current.push(current);
      const prev = undoStackRef.current.pop()!;
      ctx.putImageData(prev, 0, 0);
      setCanUndo(undoStackRef.current.length > 0);
      setCanRedo(true);
      playChime("click");
    } catch {}
  };

  const handleRedo = () => {
    const canvas = penCanvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || redoStackRef.current.length === 0) return;

    try {
      const current = ctx.getImageData(0, 0, canvas.width, canvas.height);
      undoStackRef.current.push(current);
      const next = redoStackRef.current.pop()!;
      ctx.putImageData(next, 0, 0);
      setCanUndo(true);
      setCanRedo(redoStackRef.current.length > 0);
      playChime("click");
    } catch {}
  };

  const clearPenCanvas = () => {
    const canvas = penCanvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    try {
      const snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
      undoStackRef.current.push(snapshot);
      redoStackRef.current = [];
      setCanUndo(true);
      setCanRedo(false);

      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.restore();
      playChime("click");
    } catch {}
  };

  if (!isActive) return null;

  return (
    <div className="absolute inset-0 z-30 pointer-events-auto overflow-hidden">
      {isToolbarMinimized ? (
        <div
          style={
            toolbarPos
              ? { left: `${toolbarPos.x}px`, top: `${toolbarPos.y}px` }
              : undefined
          }
          className={
            toolbarPos
              ? "fixed z-50 pointer-events-auto flex items-center gap-1.5"
              : "absolute top-3 sm:top-4 left-1/2 -translate-x-1/2 z-40 pointer-events-auto flex items-center gap-1.5"
          }
        >
          <button
            type="button"
            onClick={() => {
              setIsToolbarMinimized(false);
              playChime("click");
            }}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 text-slate-800 shadow-xl backdrop-blur-md border border-purple-300 text-xs font-bold transition-all hover:scale-105 active:scale-95"
            title="মার্কার টুলস বড় করুন"
          >
            <PenTool className="w-3.5 h-3.5 text-purple-600" />
            <span>মার্কার মেনু</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              playChime("click");
            }}
            className="p-1.5 rounded-full bg-white/95 text-rose-600 shadow-xl backdrop-blur-md border border-rose-200 hover:bg-rose-50 transition-all active:scale-95"
            title="মার্কার মোড বন্ধ করুন"
            aria-label="মার্কার মোড বন্ধ করুন"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <aside
          role="toolbar"
          data-floating-menu="true"
          aria-label="স্মার্ট মার্কার ও ক্লাসরুম অ্যানোটেশন টুলস"
          style={
            toolbarPos
              ? { left: `${toolbarPos.x}px`, top: `${toolbarPos.y}px` }
              : undefined
          }
          className={
            toolbarPos
              ? "fixed z-50 p-1.5 sm:p-2 rounded-2xl bg-white/95 backdrop-blur-md border border-purple-200/90 shadow-2xl flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 max-w-[calc(100vw-1rem)] sm:max-w-[96vw] select-none touch-manipulation"
              : "absolute top-2.5 sm:top-4 left-1/2 -translate-x-1/2 p-1.5 sm:p-2 rounded-2xl bg-white/95 backdrop-blur-md border border-purple-200/90 shadow-2xl flex flex-wrap items-center justify-center gap-1 sm:gap-1.5 z-40 w-[calc(100%-1rem)] sm:w-auto max-w-[96vw] select-none touch-manipulation"
          }
        >
          <div
            onPointerDown={handleToolbarDragStart}
            onPointerMove={handleToolbarDragMove}
            onPointerUp={handleToolbarDragEnd}
            onPointerCancel={handleToolbarDragEnd}
            className="cursor-grab active:cursor-grabbing p-1 text-slate-400 hover:text-purple-600 transition-colors select-none shrink-0"
            title="টুলবারটি ড্র্যাগ করে যেকোনো পাশে সরান"
          >
            <GripVertical className="w-4 h-4" />
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center justify-center gap-0.5 sm:gap-1 bg-slate-100 p-0.5 rounded-xl shrink-0 max-w-full">
            <button
              type="button"
              onClick={() => {
                setMarkerTool("pen");
                playChime("click");
              }}
              className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                markerTool === "pen"
                  ? "bg-white text-rose-700 shadow-xs ring-1 ring-rose-200"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              title="কলম / পেন মোড (লিখুন ও দাগ দিন)"
            >
              <PenTool className="w-3.5 h-3.5 text-rose-500" />
              <span className="hidden xl:inline">পেন</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMarkerTool("highlighter");
                playChime("click");
              }}
              className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                markerTool === "highlighter"
                  ? "bg-white text-amber-700 shadow-xs ring-1 ring-amber-200"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              title="হাইলাইটার মোড (টেক্সট দৃশ্যমান রেখে হাইলাইট করুন)"
            >
              <Highlighter className="w-3.5 h-3.5 text-amber-500" />
              <span className="hidden xl:inline">হাইলাইটার</span>
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  if (markerTool !== "shape") {
                    setMarkerTool("shape");
                  } else {
                    setMarkerPopover(markerPopover === "shape" ? null : "shape");
                  }
                  playChime("click");
                }}
                className={`p-1.5 sm:px-2 sm:py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-0.5 ${
                  markerTool === "shape"
                    ? "bg-white text-purple-700 shadow-xs ring-1 ring-purple-300"
                    : "text-slate-600 hover:text-slate-900"
                }`}
                title="স্মার্ট শেইপস (ক্লিক করে বৃত্ত/তীর/বক্স পছন্দ করুন)"
              >
                {shapeType === "circle" ? (
                  <Circle className="w-3.5 h-3.5 text-purple-600" />
                ) : shapeType === "arrow" ? (
                  <ArrowRight className="w-3.5 h-3.5 text-purple-600" />
                ) : (
                  <Square className="w-3.5 h-3.5 text-purple-600" />
                )}
                <ChevronDown className="w-3 h-3 text-purple-400" />
              </button>

              {markerPopover === "shape" && (
                <div className="absolute top-full left-0 mt-2 z-50 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-purple-200 p-1.5 flex items-center gap-1 min-w-max">
                  <button
                    type="button"
                    onClick={() => {
                      setShapeType("circle");
                      setMarkerPopover(null);
                      playChime("click");
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                      shapeType === "circle"
                        ? "bg-purple-100 text-purple-900 shadow-2xs"
                        : "hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    <Circle className="w-3.5 h-3.5 text-purple-600" />
                    <span>বৃত্ত</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShapeType("arrow");
                      setMarkerPopover(null);
                      playChime("click");
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                      shapeType === "arrow"
                        ? "bg-purple-100 text-purple-900 shadow-2xs"
                        : "hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-purple-600" />
                    <span>তীর</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShapeType("box");
                      setMarkerPopover(null);
                      playChime("click");
                    }}
                    className={`px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                      shapeType === "box"
                        ? "bg-purple-100 text-purple-900 shadow-2xs"
                        : "hover:bg-slate-100 text-slate-700"
                    }`}
                  >
                    <Square className="w-3.5 h-3.5 text-purple-600" />
                    <span>বক্স</span>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setMarkerTool("laser");
                playChime("click");
              }}
              className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                markerTool === "laser"
                  ? "bg-white text-red-700 shadow-xs ring-1 ring-red-400"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              title="ম্যাজিক লেজার পয়েন্টার (ক্ষণস্থায়ী আলো)"
            >
              <Zap className="w-3.5 h-3.5 text-red-500 fill-red-500" />
              <span className="hidden xl:inline">লেজার</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMarkerTool("spotlight");
                playChime("click");
              }}
              className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                markerTool === "spotlight"
                  ? "bg-white text-sky-700 shadow-xs ring-1 ring-sky-400"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              title="ক্লাসরুম স্পটলাইট (সার্চলাইট)"
            >
              <Flashlight className="w-3.5 h-3.5 text-sky-600" />
              <span className="hidden xl:inline">স্পটলাইট</span>
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  if (markerTool !== "stamp") {
                    setMarkerTool("stamp");
                  } else {
                    setMarkerPopover(markerPopover === "stamp" ? null : "stamp");
                  }
                  playChime("click");
                }}
                className={`p-1.5 sm:px-2 sm:py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-0.5 ${
                  markerTool === "stamp"
                    ? "bg-white text-emerald-700 shadow-xs ring-1 ring-emerald-400"
                    : "text-slate-600 hover:text-slate-900"
                }`}
                title="রিওয়ার্ড স্ট্যাম্প (ক্লিক করে স্ট্যাম্প পরিবর্তন করুন)"
              >
                <span className="text-sm leading-none">{selectedStamp}</span>
                <ChevronDown className="w-3 h-3 text-emerald-600" />
              </button>

              {markerPopover === "stamp" && (
                <div className="absolute top-full left-0 mt-2 z-50 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-amber-200 p-1.5 flex items-center gap-1.5 min-w-max">
                  {["⭐", "✔️", "👏", "💯", "❤️"].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setSelectedStamp(s);
                        setMarkerPopover(null);
                        playChime("click");
                      }}
                      className={`p-1.5 rounded-xl text-lg transition-all ${
                        selectedStamp === s
                          ? "bg-amber-100 scale-115 shadow-2xs ring-1 ring-amber-400"
                          : "hover:bg-slate-100"
                      }`}
                      title={`${s} স্ট্যাম্প`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setMarkerTool("eraser");
                playChime("click");
              }}
              className={`p-1.5 sm:px-2.5 sm:py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 ${
                markerTool === "eraser"
                  ? "bg-white text-indigo-700 shadow-xs ring-1 ring-indigo-200"
                  : "text-slate-600 hover:text-slate-900"
              }`}
              title="ইরেজার (ভুল দাগ মুছে ফেলুন)"
            >
              <Eraser className="w-3.5 h-3.5 text-indigo-600" />
              <span className="hidden xl:inline">ইরেজার</span>
            </button>
          </div>

          {markerTool !== "eraser" &&
            markerTool !== "laser" &&
            markerTool !== "spotlight" &&
            markerTool !== "stamp" && (
              <div className="relative shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setMarkerPopover(markerPopover === "color" ? null : "color");
                    playChime("click");
                  }}
                  className={`flex items-center gap-1.5 px-2 py-1 rounded-xl border transition-all ${
                    markerPopover === "color"
                      ? "bg-purple-50 border-purple-300 ring-2 ring-purple-400/50 shadow-2xs"
                      : "bg-slate-50 border-slate-200 hover:bg-slate-100"
                  }`}
                  title="রং ও ব্রাশ সাইজ নির্বাচন করুন"
                  aria-label="রং ও সাইজ প্যালেট"
                >
                  <span
                    className="w-4 h-4 rounded-full border border-slate-400/60 shadow-2xs shrink-0"
                    style={{ backgroundColor: penColor }}
                  />
                  <span className="flex items-center gap-0.5 shrink-0">
                    <span
                      className="rounded-full bg-slate-700 shrink-0"
                      style={{
                        width:
                          brushSize === "fine"
                            ? "4px"
                            : brushSize === "medium"
                              ? "7px"
                              : "10px",
                        height:
                          brushSize === "fine"
                            ? "4px"
                            : brushSize === "medium"
                              ? "7px"
                              : "10px",
                      }}
                    />
                  </span>
                  <ChevronDown className="w-3 h-3 text-slate-500" />
                </button>

                {markerPopover === "color" && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 z-50 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-purple-200 p-3 space-y-3 w-64 max-w-[calc(100vw-2rem)] select-none">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                      <span className="text-[11px] font-bold uppercase text-purple-900 tracking-wider">
                        রং ও ব্রাশের মাপ
                      </span>
                      <button
                        type="button"
                        onClick={() => setMarkerPopover(null)}
                        aria-label="প্যালেট বন্ধ করুন"
                        className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-slate-500 block">
                        মার্কার রং:
                      </span>
                      <div
                        className="grid grid-cols-6 gap-1.5 justify-items-center"
                        role="group"
                        aria-label="রং নির্বাচন"
                      >
                        {[
                          { color: "#ef4444", name: "লাল" },
                          { color: "#f59e0b", name: "হলুদ" },
                          { color: "#10b981", name: "সবুজ" },
                          { color: "#0ea5e9", name: "নীল" },
                          { color: "#8b5cf6", name: "বেগুনি" },
                          { color: "#0f172a", name: "কালো" },
                        ].map((item) => (
                          <button
                            key={item.color}
                            type="button"
                            onClick={() => {
                              setPenColor(item.color);
                              playChime("click");
                            }}
                            aria-label={`${item.name} রং`}
                            className={`w-8 h-8 min-w-[32px] min-h-[32px] rounded-full border-2 transition-transform cursor-pointer touch-manipulation flex items-center justify-center ${
                              penColor === item.color
                                ? "border-slate-900 scale-110 ring-2 ring-purple-400"
                                : "border-white hover:scale-105 shadow-2xs"
                            }`}
                            style={{ backgroundColor: item.color }}
                            title={`${item.name} রং`}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1 pt-1 border-t border-slate-100">
                      <span className="text-[10px] font-bold text-slate-500 block">
                        ব্রাশের মাপ:
                      </span>
                      <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl">
                        {(
                          [
                            { id: "fine", label: "চিকন", dot: "w-1.5 h-1.5" },
                            { id: "medium", label: "মাঝারি", dot: "w-2.5 h-2.5" },
                            { id: "bold", label: "মোটা", dot: "w-3.5 h-3.5" },
                          ] as const
                        ).map((b) => (
                          <button
                            key={b.id}
                            type="button"
                            onClick={() => {
                              setBrushSize(b.id);
                              playChime("click");
                            }}
                            className={`py-2 min-h-[40px] rounded-lg text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer touch-manipulation ${
                              brushSize === b.id
                                ? "bg-white text-purple-900 shadow-2xs"
                                : "text-slate-600 hover:text-slate-900"
                            }`}
                          >
                            <span className={`${b.dot} rounded-full bg-slate-800`} />
                            <span>{b.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

          <div className="h-4 w-[1px] bg-slate-200 shrink-0 mx-0.5" />

          <div
            className="flex items-center gap-1 shrink-0"
            role="group"
            aria-label="মার্কার অ্যাকশন টুলস"
          >
            <button
              type="button"
              onClick={handleUndo}
              disabled={!canUndo}
              aria-label="পূর্বের অবস্থায় ফিরুন (Undo)"
              className={`p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl border transition-all touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                canUndo
                  ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200 active:scale-95"
                  : "bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed"
              }`}
              title="পূর্বের অবস্থায় ফিরুন (Undo)"
            >
              <Undo2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleRedo}
              disabled={!canRedo}
              aria-label="পরবর্তী অবস্থায় যান (Redo)"
              className={`p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl border transition-all touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
                canRedo
                  ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200 active:scale-95"
                  : "bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed"
              }`}
              title="পরবর্তী অবস্থায় যান (Redo)"
            >
              <Redo2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={exportAnnotatedSlide}
              aria-label="নোটসহ স্লাইড ছবি হিসেবে সেভ করুন (Save PNG)"
              className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 transition-colors active:scale-95 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              title="নোটসহ স্লাইড ছবি হিসেবে সেভ করুন (Save PNG)"
            >
              <Camera className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={clearPenCanvas}
              aria-label="স্লাইডের সব আঁকা মুছে ফেলুন (Clear All)"
              className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 transition-colors active:scale-95 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
              title="স্লাইডের সব আঁকা মুছে ফেলুন (Clear All)"
            >
              <Trash2 className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setIsToolbarMinimized(true);
                playChime("click");
              }}
              aria-label="টুলবার ছোট করে রাখুন (Minimize)"
              className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200 transition-colors active:scale-95 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
              title="টুলবার ছোট করে রাখুন (Minimize)"
            >
              <ChevronUp className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="মার্কার টুলবার বন্ধ করুন (Close)"
              className="p-2 min-w-[36px] min-h-[36px] flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200 transition-colors active:scale-95 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-500"
              title="মার্কার টুলবার বন্ধ করুন (Close)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </aside>
      )}

      <canvas
        ref={penCanvasRef}
        data-slide-overlay-canvas="true"
        className="absolute inset-0 w-full h-full touch-none"
      />

      <canvas
        ref={laserCanvasRef}
        data-slide-overlay-canvas="true"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="absolute inset-0 w-full h-full touch-none"
        style={{
          cursor:
            markerTool === "eraser"
              ? "cell"
              : markerTool === "spotlight"
                ? "none"
                : markerTool === "stamp"
                  ? "copy"
                  : "crosshair",
        }}
      />
    </div>
  );
}
