type IconProps = React.SVGProps<SVGSVGElement>;

export const UserIcon = ({ className = "h-4 w-4", ...props }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...props}>
    <circle cx="12" cy="8" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path
      d="M6 19.5v-.5a6 6 0 0 1 12 0v.5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.8"
    />
  </svg>
);
