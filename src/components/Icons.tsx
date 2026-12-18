import React from "react";

export const ToolIcon: React.FC<{ name: string }> = ({ name }) => {
  switch (name) {
    case "Figma":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M8 2h4v6H8a3 3 0 1 1 0-6z" fill="#F24E1E" />
          <path d="M12 2h4a3 3 0 1 1 0 6h-4V2z" fill="#FF7262" />
          <path d="M12 8h4a3 3 0 1 1 0 6h-4V8z" fill="#1ABCFE" />
          <path d="M8 8h4v6H8a3 3 0 1 1 0-6z" fill="#A259FF" />
          <path d="M8 14h4v3a3 3 0 1 1-4-3z" fill="#0ACF83" />
        </svg>
      );
    case "Framer":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path d="M5 3h14v6h-7L5 3z" fill="#5ee7ff" />
          <path d="M5 9h7l7 6H5V9z" fill="#0099ff" />
          <path d="M5 15h7v6l-7-6z" fill="#0055ff" />
        </svg>
      );
    case "Illustrator":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#330000" stroke="#FF9A00" strokeWidth="1.5" />
          <text x="6.2" y="16" fill="#FF9A00" fontSize="10.5" fontWeight="700" fontFamily="Inter, sans-serif">
            Ai
          </text>
        </svg>
      );
    case "After Effects":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#00005B" stroke="#9999FF" strokeWidth="1.5" />
          <text x="5.2" y="16" fill="#9999FF" fontSize="10.5" fontWeight="700" fontFamily="Inter, sans-serif">
            Ae
          </text>
        </svg>
      );
    case "Blender":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <circle cx="13.5" cy="13.5" r="5.5" stroke="#EA7600" strokeWidth="2.2" />
          <circle cx="13.5" cy="13.5" r="2.2" fill="#265787" />
          <path d="M8.5 11.5L4 14.5M10 8.5L5.5 6.5M14 8l-2-4" stroke="#EA7600" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "Notion":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 5.5L15.5 4l3.5 2v13.5l-10.5 1L5 18V5.5z"
            fill="#f5f5f7"
            fillOpacity="0.92"
          />
          <path d="M9 9.5h1.8l3.2 5.2V9.5H15.5v7h-1.8l-3.2-5.2v5.2H9v-7z" fill="#07070b" />
        </svg>
      );
    case "Linear":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="#8b7cff" strokeWidth="1.8" />
          <path d="M5.5 14.5l4 4M4.5 10.5l9 9M7.5 6.5l10 10" stroke="#8b7cff" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Miro":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#FFD02F" />
          <path d="M7 17V8l3.2 3L13 7l3.5 3.5V17h-2.2v-4.8L12 14.5 9.2 12V17H7z" fill="#050038" />
        </svg>
      );
    default:
      return null;
  }
};

export const SocialIcon: React.FC<{ name: string }> = ({ name }) => {
  switch (name) {
    case "GitHub":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      );
    case "LinkedIn":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
    case "Instagram":
      return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    default:
      return null;
  }
};

export const CompanyMark: React.FC<{ index: number }> = ({ index }) => {
  const shapes = [
    <circle cx="8" cy="8" r="5" stroke="currentColor" strokeWidth="1.6" />,
    <rect x="3" y="3" width="10" height="10" rx="2.5" stroke="currentColor" strokeWidth="1.6" />,
    <path d="M8 2l5 6-5 6-5-6 5-6z" stroke="currentColor" strokeWidth="1.6" />,
    <path d="M3 12L8 3l5 9H3z" stroke="currentColor" strokeWidth="1.6" />,
    <path d="M4 4h4v4H4zM8 8h4v4H8z" fill="currentColor" />,
    <circle cx="6" cy="8" r="3" fill="currentColor" fillOpacity="0.6" />,
  ];
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ opacity: 0.72 }}>
      {shapes[index % shapes.length]}
    </svg>
  );
};

export const DoubleStarIcon: React.FC = () => (
  <svg width="42" height="42" viewBox="0 0 42 42" fill="none">
    <defs>
      <linearGradient id="footerStarGrad" x1="0" y1="0" x2="42" y2="42" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#ff6bb5" />
        <stop offset="100%" stopColor="#ffc46b" />
      </linearGradient>
    </defs>
    <path
      d="M17 5L19.6 14.4L29 17L19.6 19.6L17 29L14.4 19.6L5 17L14.4 14.4L17 5Z"
      fill="url(#footerStarGrad)"
    />
    <path
      d="M31 23L32.4 27.6L37 29L32.4 30.4L31 35L29.6 30.4L25 29L29.6 27.6L31 23Z"
      fill="url(#footerStarGrad)"
      fillOpacity="0.85"
    />
  </svg>
);
