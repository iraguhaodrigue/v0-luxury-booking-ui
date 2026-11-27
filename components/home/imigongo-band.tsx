// A band inspired by Imigongo, the geometric cow-dung art from eastern Rwanda.
// Used as a divider between the hero hills and the page.
export function ImigongoBand({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`h-7 w-full bg-[#17211C] ${className}`}>
      <svg className="h-full w-full" preserveAspectRatio="none">
        <defs>
          <pattern id="imigongo" width="40" height="28" patternUnits="userSpaceOnUse">
            <polyline points="0,22 10,6 20,22 30,6 40,22" fill="none" stroke="#EDF1EC" strokeWidth="3" />
            <polyline points="0,28 10,12 20,28 30,12 40,28" fill="none" stroke="#D19A2A" strokeWidth="2" />
            <polyline points="0,16 10,0 20,16 30,0 40,16" fill="none" stroke="#EDF1EC" strokeWidth="1.5" opacity="0.45" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#imigongo)" />
      </svg>
    </div>
  )
}
