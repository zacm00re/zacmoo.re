import Link from "next/link";

function ExternalIcon() {
    // heroicons arrow-up-right
    return (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" className="select-none size-3 inline-block">
        <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 19.5 15-15m0 0H8.25m11.25 0v11.25" />
      </svg>      
    );
  }

type Props = {
    href: string;
    children: React.ReactNode;
    className?: string;
};
  

export default function ExternalLink({ href, children, className }: Props) {
    return (
        <div className="gap-5">
        <Link
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={className}
        >
          {children}
        </Link>{" "}
        <ExternalIcon/>
        </div>
        
      );
}