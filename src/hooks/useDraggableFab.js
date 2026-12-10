import { useState, useEffect, useRef, useCallback } from "react";
import { readStorage, writeStorage } from "../services/storageService.js";

const EDGE_MARGIN = 4;
const DRAG_THRESHOLD = 4;
const DEFAULT_BOTTOM_OFFSET = 88;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function useDraggableFab(size) {
  const [pos, setPos] = useState(null);
  const drag = useRef({ dragging: false, moved: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  useEffect(() => {
    (async () => {
      const saved = await readStorage("fabPos");
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (saved && typeof saved.x === "number" && typeof saved.y === "number") {
        setPos({
          x: clamp(saved.x, EDGE_MARGIN, vw - size - EDGE_MARGIN),
          y: clamp(saved.y, EDGE_MARGIN, vh - size - EDGE_MARGIN),
        });
        return;
      }
      const colRight = Math.max(16, vw / 2 - 256 + 16);
      setPos({ x: vw - colRight - size, y: vh - DEFAULT_BOTTOM_OFFSET - size });
    })();
  }, [size]);

  const onPointerDown = useCallback((e) => {
    if (!pos) return;
    drag.current = { dragging: true, moved: false, startX: e.clientX, startY: e.clientY, origX: pos.x, origY: pos.y };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }, [pos]);

  const onPointerMove = useCallback((e) => {
    const d = drag.current;
    if (!d.dragging) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (Math.abs(dx) > DRAG_THRESHOLD || Math.abs(dy) > DRAG_THRESHOLD) d.moved = true;
    setPos({
      x: clamp(d.origX + dx, EDGE_MARGIN, window.innerWidth - size - EDGE_MARGIN),
      y: clamp(d.origY + dy, EDGE_MARGIN, window.innerHeight - size - EDGE_MARGIN),
    });
  }, [size]);

  const onPointerUp = useCallback(() => {
    const d = drag.current;
    if (!d.dragging) return;
    d.dragging = false;
    setPos((p) => {
      if (p) writeStorage("fabPos", p);
      return p;
    });
  }, []);

  const handleClick = useCallback((action) => () => {
    if (drag.current.moved) {
      drag.current.moved = false;
      return;
    }
    action();
  }, []);

  return { pos, handleClick, dragHandlers: { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp } };
}
