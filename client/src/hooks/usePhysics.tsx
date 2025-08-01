import { useState, useEffect, useCallback } from "react";

interface PhysicsObject {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  mass: number;
  bounce: number;
  gravity: number;
}

export function usePhysics(initialObjects: PhysicsObject[] = []) {
  const [objects, setObjects] = useState<PhysicsObject[]>(initialObjects);
  const [isRunning, setIsRunning] = useState(false);

  const updatePhysics = useCallback((deltaTime: number) => {
    setObjects(prevObjects => 
      prevObjects.map(obj => {
        // Apply gravity
        const newVy = obj.vy + obj.gravity * deltaTime;
        
        // Update position
        let newX = obj.x + obj.vx * deltaTime;
        let newY = obj.y + newVy * deltaTime;
        let newVx = obj.vx;
        
        // Boundary collision (simple screen bounds)
        if (newX <= 0 || newX >= window.innerWidth) {
          newVx = -newVx * obj.bounce;
          newX = Math.max(0, Math.min(window.innerWidth, newX));
        }
        
        if (newY <= 0 || newY >= window.innerHeight) {
          const newVyBounce = -newVy * obj.bounce;
          newY = Math.max(0, Math.min(window.innerHeight, newY));
          
          return {
            ...obj,
            x: newX,
            y: newY,
            vx: newVx,
            vy: newVyBounce
          };
        }
        
        return {
          ...obj,
          x: newX,
          y: newY,
          vx: newVx,
          vy: newVy
        };
      })
    );
  }, []);

  useEffect(() => {
    if (!isRunning) return;
    
    let lastTime = performance.now();
    let animationId: number;
    
    const animate = (currentTime: number) => {
      const deltaTime = (currentTime - lastTime) / 1000; // Convert to seconds
      lastTime = currentTime;
      
      updatePhysics(deltaTime);
      animationId = requestAnimationFrame(animate);
    };
    
    animationId = requestAnimationFrame(animate);
    
    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [isRunning, updatePhysics]);

  const addObject = useCallback((object: PhysicsObject) => {
    setObjects(prev => [...prev, object]);
  }, []);

  const removeObject = useCallback((id: string) => {
    setObjects(prev => prev.filter(obj => obj.id !== id));
  }, []);

  const startPhysics = useCallback(() => {
    setIsRunning(true);
  }, []);

  const stopPhysics = useCallback(() => {
    setIsRunning(false);
  }, []);

  return {
    objects,
    addObject,
    removeObject,
    startPhysics,
    stopPhysics,
    isRunning
  };
}
