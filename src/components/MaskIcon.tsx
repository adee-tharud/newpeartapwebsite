export default function MaskIcon({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`block shrink-0 bg-current mask-contain mask-center mask-no-repeat ${className}`}
    />
  )
}
