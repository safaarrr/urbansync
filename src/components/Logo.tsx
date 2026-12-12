export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="340 260 920 680" className={className} role="img" aria-label="Urban Sync logo">
      <defs>
        <linearGradient id="us-g" x1="350" x2="1250" y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#7F5BB5" /><stop offset=".55" stopColor="#F08C9B" /><stop offset="1" stopColor="#FBB291" />
        </linearGradient>
      </defs>
      <path fill="url(#us-g)" d="M378 385C385 372 420 372 450 378C530 395 580 450 605 520C625 580 640 620 680 665C750 740 850 745 940 750C950 752 948 760 945 768C900 880 800 925 690 920C560 915 450 860 390 740C360 690 355 640 360 560C360 500 368 440 378 385Z" />
      <path fill="url(#us-g)" d="M1122 290C1040 318 950 380 942 480C950 470 1040 468 1100 490C1190 525 1245 610 1242 690C1238 780 1180 860 1104 923C1108 900 1105 880 1095 860C1060 790 1000 750 930 738C860 725 780 715 735 640C700 580 705 520 730 470C780 360 900 280 1040 276C1080 277 1110 283 1122 290Z" />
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
