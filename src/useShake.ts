import { useState, useEffect, useCallback } from 'react';

interface UseShakeOptions {
  threshold?: number; // How hard they need to shake (default: 15)
  timeout?: number;   // Milliseconds between allowed shakes (default: 1000)
  onShake: () => void;
}

export function useShake({ threshold = 15, timeout = 1000, onShake }: UseShakeOptions) {
  const [permissionState, setPermissionState] = useState<'prompt' | 'granted' | 'denied' | 'not_supported'>('prompt');
  
  // Keep track of the last time a shake was registered to prevent spam
  const [lastShakeTime, setLastShakeTime] = useState(0);

  // We need to keep track of the last known position
  // We use values outside the render cycle or in refs to avoid re-renders on every motion event
  let lastX: number | null = null;
  let lastY: number | null = null;
  let lastZ: number | null = null;

  const handleMotion = useCallback((event: DeviceMotionEvent) => {
    const current = event.accelerationIncludingGravity;
    if (!current || current.x === null || current.y === null || current.z === null) return;

    if (lastX !== null && lastY !== null && lastZ !== null) {
      const deltaX = Math.abs(lastX - current.x);
      const deltaY = Math.abs(lastY - current.y);
      const deltaZ = Math.abs(lastZ - current.z);

      // A simple formula to determine total abrupt movement
      if (deltaX + deltaY + deltaZ > threshold) {
        const now = Date.now();
        if (now - lastShakeTime > timeout) {
          setLastShakeTime(now);
          onShake();
        }
      }
    }

    lastX = current.x;
    lastY = current.y;
    lastZ = current.z;
  }, [threshold, timeout, onShake, lastShakeTime]);

  const requestPermission = async () => {
    // Check if the DeviceMotionEvent exists and requires a permission prompt (iOS 13+)
    if (typeof (DeviceMotionEvent as any).requestPermission === 'function') {
      try {
        const permission = await (DeviceMotionEvent as any).requestPermission();
        if (permission === 'granted') {
          setPermissionState('granted');
        } else {
          setPermissionState('denied');
        }
      } catch (error) {
        console.error("Error requesting motion permission:", error);
        setPermissionState('denied');
      }
    } else {
      // Non-iOS 13+ devices (Android, older iOS) usually don't need explicit permission via this API
      if (window.DeviceMotionEvent) {
        setPermissionState('granted');
      } else {
        setPermissionState('not_supported');
      }
    }
  };

  useEffect(() => {
    if (permissionState === 'granted') {
      window.addEventListener('devicemotion', handleMotion);
    }
    
    return () => {
      window.removeEventListener('devicemotion', handleMotion);
    };
  }, [permissionState, handleMotion]);

  useEffect(() => {
    if (typeof window !== 'undefined' && typeof (DeviceMotionEvent as any).requestPermission !== 'function') {
        if (!window.DeviceMotionEvent) {
             setPermissionState('not_supported');
        }
    }
  }, []);

  return { permissionState, requestPermission };
}
