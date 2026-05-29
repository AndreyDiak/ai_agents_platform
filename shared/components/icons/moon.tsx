type IconProps = React.SVGProps<SVGSVGElement>;

export const MoonIcon = ({ className = "h-4 w-4", ...props }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...props}>
    <path
      d="M20.7 14.4A8.9 8.9 0 1 1 9.6 3.3a.7.7 0 0 1 .8 1A7.5 7.5 0 0 0 19.7 13.6a.7.7 0 0 1 1 0 .7.7 0 0 1 0 .8Z"
      fill="currentColor"
    />
  </svg>
);
