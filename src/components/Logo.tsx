export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="340 260 920 680" className={className} role="img" aria-label="Urban Sync logo">
      <defs>
        <linearGradient id="us-g" gradientUnits="userSpaceOnUse" x1="360" y1="0" x2="1245" y2="0">
          <stop offset="0" stopColor="#7B4DFF" /><stop offset=".6" stopColor="#FF5FA2" /><stop offset="1" stopColor="#FFB27A" />
        </linearGradient>
      </defs>
      <path fill="url(#us-g)" d="M385 380C400 372 520 365 580 470C610 520 610 560 640 610C690 700 800 740 940 750C950 750 950 758 948 762C900 900 760 930 680 920C520 910 400 790 365 650C355 580 365 470 378 390Z" />
      <path fill="url(#us-g)" d="M1122 290C1040 315 950 380 942 478C942 485 950 478 1010 472C1120 470 1240 540 1242 680C1240 790 1180 860 1104 924C1110 880 1090 800 1000 750C960 735 900 730 860 715C760 690 700 630 708 550C715 400 850 300 1040 275C1080 275 1110 285 1122 290Z" />
    </svg>
  );
}
export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="h-7 w-auto" />
      <span className="font-display text-lg font-bold tracking-tight">Urban Sync</span>
    </span>
  );
}