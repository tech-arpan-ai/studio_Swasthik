import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width="1em"
      height="1em"
      fill="currentColor"
      {...props}
    >
      <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Z" opacity="0.2" />
      <path d="M200,128a8,8,0,0,1-8,8H144v24a8,8,0,0,1-16,0V136H128a8,8,0,0,1,0-16h-4a24,24,0,0,0-43.2,0H72a8,8,0,0,1,0-16h4.8a24,24,0,0,0,43.2,0H128V88a8,8,0,0,1,16,0v24h48a8,8,0,0,1,8,8Z" />
    </svg>
  );
}
