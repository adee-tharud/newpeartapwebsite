const sizes = {
  header: 'size-[2.125rem] rounded-[26%]',
  footer: 'size-7 rounded-[26%]',
  download: 'size-[4.5rem] rounded-[26%]',
}

export default function BrandMark({ size = 'header' }: { size?: keyof typeof sizes }) {
  return (
    <span className={`block shrink-0 overflow-hidden ${sizes[size]}`}>
      <img
        alt=""
        src="/peartap-icon.webp"
        width="144"
        height="144"
        className="size-full"
      />
    </span>
  )
}
