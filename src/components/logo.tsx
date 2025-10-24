export function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      data-version="2"
    >
      <g>
        <path
          d="M20,80 Q50,90 80,80 Q90,50 80,20 Q50,10 20,20 Q10,50 20,80"
          fill="hsl(var(--primary))"
        />
        <path
          d="M30,70 Q50,75 70,70 Q75,50 70,30 Q50,25 30,30 Q25,50 30,70"
          fill="hsl(var(--accent))"
        />
        <text
          x="50"
          y="58"
          fontFamily="Poppins, sans-serif"
          fontSize="40"
          fontWeight="bold"
          fill="hsl(var(--primary-foreground))"
          textAnchor="middle"
        >
          W
        </text>
      </g>
    </svg>
  );
}
