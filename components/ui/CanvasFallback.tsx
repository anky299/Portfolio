'use client';

import React from 'react';

export function CanvasFallback() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#030712]">
      {/* 1. Base grid layer */}
      <div className="absolute inset-0 universe-grid opacity-25" />

      {/* 2. Atmospheric subtle radial glows (restrained, non-excessive) */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 -translate-y-1/3 w-[600px] h-[600px] bg-sky-600/10 rounded-full blur-[140px]" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/3 w-[700px] h-[700px] bg-indigo-600/08 rounded-full blur-[160px]" />

      {/* 3. Ambient dots matrix */}
      <div className="absolute inset-0 universe-dots opacity-15" />

      {/* 4. Subtle SVG grain noise texture overlay */}
      <div className="absolute inset-0 bg-noise pointer-events-none opacity-40" />
    </div>
  );
}
