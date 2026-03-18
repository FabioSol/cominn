import cominnSvg from "@/assets/cominn.svg"

export function CominnLogoSmall({ className = "" }: { className?: string }) {
  return <img src={cominnSvg} alt="COMINN" width={38} height={38} className={`inline-block ${className}`} />
}

export function CominnLogoSmallWhite({ className = "" }: { className?: string }) {
  return <img src={cominnSvg} alt="COMINN" width={38} height={38} className={`inline-block brightness-0 invert ${className}`} />
}

export function CominnLogoFullWhite({ width = 260, height = 203 }: { width?: number; height?: number }) {
  return <img src={cominnSvg} alt="COMINN - Comunicación e Innovación" width={width} height={height} className="mx-auto block brightness-0 invert" />
}

export function CominnLogoFullColor({ width = 220, height = 172 }: { width?: number; height?: number }) {
  return <img src={cominnSvg} alt="COMINN - Comunicación e Innovación" width={width} height={height} className="mx-auto block" />
}
