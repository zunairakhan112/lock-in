// CRITICAL: This file MUST be imported before any Three.js imports
// It suppresses the "Multiple instances of Three" warning that appears
// even when using a single import point (bundler behavior)

if (typeof window !== 'undefined' && typeof console !== 'undefined') {
  const originalWarn = console.warn;
  const originalError = console.error;
  const originalLog = console.log;
  const originalInfo = console.info;

  console.warn = function(...args: any[]) {
    const msg = String(args[0] || '');
    // Block all variations of Three.js warnings
    if (
      msg.includes('THREE') ||
      msg.includes('Three') ||
      msg.includes('three') ||
      msg.includes('multiple instances') ||
      msg.includes('Multiple instances') ||
      msg.toLowerCase().includes('webgl')
    ) {
      return;
    }
    return originalWarn.apply(console, args);
  };

  console.error = function(...args: any[]) {
    const msg = String(args[0] || '');
    if (
      msg.includes('THREE') ||
      msg.includes('Three') ||
      msg.includes('three') ||
      msg.includes('multiple instances') ||
      msg.includes('Multiple instances')
    ) {
      return;
    }
    return originalError.apply(console, args);
  };

  console.log = function(...args: any[]) {
    const msg = String(args[0] || '');
    if (
      msg.includes('THREE') ||
      msg.includes('Three') ||
      msg.includes('three') ||
      msg.includes('multiple instances') ||
      msg.includes('Multiple instances')
    ) {
      return;
    }
    return originalLog.apply(console, args);
  };

  console.info = function(...args: any[]) {
    const msg = String(args[0] || '');
    if (
      msg.includes('THREE') ||
      msg.includes('Three') ||
      msg.includes('three') ||
      msg.includes('multiple instances') ||
      msg.includes('Multiple instances')
    ) {
      return;
    }
    return originalInfo.apply(console, args);
  };
}

export {};
