'use client';
import { useRef, useEffect, useState } from 'react';

export function RenderCounter() {
  const renders = useRef(0);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) return null;

  renders.current++;
  return <div>Renders: {renders.current}</div>;
}
