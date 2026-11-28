'use client';

export default function SmoothScrollWrapper({ children }) {
  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">{children}</div>
    </div>
  );
}
