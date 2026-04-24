export const PigeonLogo = ({ size = 24, className = "" }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width={size} height={size}>
    <defs>
      <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#0ea5e9" />
        <stop offset="50%" stopColor="#8b5cf6" />
        <stop offset="100%" stopColor="#a855f7" />
      </linearGradient>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="8" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <path d="M128,40 C100,40 85,60 85,80 C85,90 70,100 60,105 C80,110 90,120 95,140 C100,180 120,200 150,210 C180,220 220,210 220,210 C200,190 180,180 160,170 C190,160 210,140 210,140 C180,130 160,110 140,90 C135,80 140,50 128,40 Z" fill="none" stroke="url(#neonGradient)" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" filter="url(#glow)" />
    <circle cx="105" cy="70" r="8" fill="#0ea5e9" filter="url(#glow)"/>
    <path d="M110,110 L150,150" stroke="url(#neonGradient)" strokeWidth="6" strokeLinecap="round" strokeDasharray="8 8" />
  </svg>
);
