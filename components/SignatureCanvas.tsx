
import React, { useRef, useEffect, useImperativeHandle, forwardRef, useState } from 'react';

export interface SignatureCanvasRef {
  clear: () => void;
  getSignature: () => string | null;
}

const SignatureCanvas = forwardRef<SignatureCanvasRef>((props, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isEmpty, setIsEmpty] = useState(true);

  const getContext = () => canvasRef.current?.getContext('2d');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = getContext();
    if (!context) return;
    
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.strokeStyle = '#1e293b'; // slate-800
    context.lineWidth = 3;

    // Handle dark mode
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
       context.strokeStyle = '#f8fafc'; // slate-50
    }

    const startDrawing = (event: MouseEvent | TouchEvent) => {
      event.preventDefault();
      const { offsetX, offsetY } = getCoords(event);
      context.beginPath();
      context.moveTo(offsetX, offsetY);
      setIsDrawing(true);
      setIsEmpty(false);
    };

    const draw = (event: MouseEvent | TouchEvent) => {
      if (!isDrawing) return;
      event.preventDefault();
      const { offsetX, offsetY } = getCoords(event);
      context.lineTo(offsetX, offsetY);
      context.stroke();
    };

    const stopDrawing = () => {
      if (!isDrawing) return;
      context.closePath();
      setIsDrawing(false);
    };

    const getCoords = (event: MouseEvent | TouchEvent) => {
        const rect = canvas.getBoundingClientRect();
        if (event instanceof MouseEvent) {
            return { offsetX: event.clientX - rect.left, offsetY: event.clientY - rect.top };
        }
        if (event.touches && event.touches.length > 0) {
            return { offsetX: event.touches[0].clientX - rect.left, offsetY: event.touches[0].clientY - rect.top };
        }
        return { offsetX: 0, offsetY: 0 };
    };

    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseleave', stopDrawing);
    
    canvas.addEventListener('touchstart', startDrawing);
    canvas.addEventListener('touchmove', draw);
    canvas.addEventListener('touchend', stopDrawing);

    return () => {
      canvas.removeEventListener('mousedown', startDrawing);
      canvas.removeEventListener('mousemove', draw);
      canvas.removeEventListener('mouseup', stopDrawing);
      canvas.removeEventListener('mouseleave', stopDrawing);
      
      canvas.removeEventListener('touchstart', startDrawing);
      canvas.removeEventListener('touchmove', draw);
      canvas.removeEventListener('touchend', stopDrawing);
    };
  }, [isDrawing]);

  useImperativeHandle(ref, () => ({
    clear: () => {
      const canvas = canvasRef.current;
      const context = getContext();
      if (canvas && context) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        setIsEmpty(true);
      }
    },
    getSignature: () => {
      const canvas = canvasRef.current;
      if (canvas && !isEmpty) {
        return canvas.toDataURL('image/png');
      }
      return null;
    }
  }));

  return (
    <canvas
      ref={canvasRef}
      width={450}
      height={200}
      className="bg-slate-100 dark:bg-slate-700 border-2 border-dashed border-slate-300 dark:border-slate-500 rounded-md cursor-crosshair w-full"
    />
  );
});

SignatureCanvas.displayName = 'SignatureCanvas';

export default SignatureCanvas;
