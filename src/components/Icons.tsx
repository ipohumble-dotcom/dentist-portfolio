import type { SVGProps } from "react";

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M24 12a12 12 0 1 0-13.9 11.85v-8.38H7.08V12h3.02V9.36c0-2.99 1.79-4.64 4.52-4.64 1.31 0 2.68.23 2.68.23v2.95h-1.51c-1.49 0-1.95.92-1.95 1.87V12h3.32l-.53 3.47h-2.79v8.38A12 12 0 0 0 24 12Z" />
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15s-.77.97-.94 1.17c-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Zm-5.42 7.4a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.89-9.89a9.83 9.83 0 0 1 6.99 2.9 9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.89-9.89 9.89Zm8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41Z" />
    </svg>
  );
}

const TOOTH =
  "M12 5.5c1.6-1.3 3.2-2 4.9-1.7 2.6.5 3.7 2.9 3.2 5.6-.3 1.7-1.2 2.8-1.6 4.6-.5 2.3-.8 6.5-2.6 6.5-1.9 0-1.4-5-3.9-5s-2 5-3.9 5c-1.8 0-2.1-4.2-2.6-6.5-.4-1.8-1.3-2.9-1.6-4.6-.5-2.7.6-5.1 3.2-5.6 1.7-.3 3.3.4 4.9 1.7Z";

/** أيقونات خدمات الأسنان */
export function ToothIcon({ name, ...props }: { name: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {name === "search" && (
        <>
          <path d={TOOTH} transform="translate(0 0) scale(0.78)" />
          <circle cx="17" cy="16.5" r="3.8" />
          <path d="m19.8 19.3 2.7 2.7" />
        </>
      )}
      {name === "sparkle" && (
        <>
          <path d={TOOTH} transform="translate(0 4) scale(0.8)" />
          <path d="M19 2v5M16.5 4.5h5M21 10v3M19.500 11.500h3" />
        </>
      )}
      {name === "filling" && (
        <>
          <path d={TOOTH} />
          <path d="M8.5 7.5c1 1.6 2.2 2 3.5 1.4 1.2-.6 2.6-.5 3.3.6-.4 1.800-2 2.800-3.600 2.400-1.800-.4-3.200-2.200-3.200-4.400Z" fill="currentColor" />
        </>
      )}
      {name === "root" && (
        <>
          <path d={TOOTH} />
          <path d="M12 8v3.500M12 11.500c-2.200 1-2.800 3.500-3.200 6M12 11.500c2.200 1 2.800 3.500 3.200 6" />
        </>
      )}
      {name === "crown" && (
        <>
          <path d="M4 9 3 3l5 3 4-4 4 4 5-3-1 6H4Z" />
          <path d="M5.5 12c0 3 1 9.500 3 9.500s1.200-5 3.500-5 1.500 5 3.500 5 3-6.500 3-9.500" />
        </>
      )}
      {name === "kids" && (
        <>
          <path d={TOOTH} />
          <path d="M9 9h.01M15 9h.01" strokeWidth={2.4} />
          <path d="M9 11.500c1.700 1.800 4.300 1.800 6 0" />
        </>
      )}
      {name === "shine" && (
        <>
          <path d={TOOTH} />
          <path d="M8 8.500c.3-1.200 1.200-2 2.400-2" />
          <path d="m15 8 .7 1.800 1.800.7-1.8.7L15 13l-.7-1.800-1.8-.7 1.800-.7L15 8Z" fill="currentColor" />
        </>
      )}
      {name === "bolt" && (
        <>
          <path d={TOOTH} />
          <path d="m13 7-3.500 5h3L11 16l4-5.500h-3L13 7Z" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

export function Sparkle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12C7 11 11 7 12 0Z" />
    </svg>
  );
}
