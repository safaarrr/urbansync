export default function LogoFilter() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="logo-filter-defs"
      xmlns="http://www.w3.org/2000/svg"
    >
      <filter id="urban-sync-logo-alpha" colorInterpolationFilters="sRGB">
        <feColorMatrix
          type="matrix"
          values="1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 -2.05 -2.05 0 3.4"
        />
      </filter>
    </svg>
  );
}
