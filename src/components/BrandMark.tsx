import artwork from '../assets/peartap/brand-art.jpg'

const sizes = {
  header: 'size-[2.125rem] rounded-[26%]',
  footer: 'size-7 rounded-[26%]',
  download: 'size-[4.5rem] rounded-[26%]',
}

export default function BrandMark({ size = 'header' }: { size?: keyof typeof sizes }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden ${sizes[size]}`}>
      {/* The same crop is used at all three sizes in the reference. */}
      <img
        alt=""
        src={artwork}
        width="1448"
        height="1086"
        className="absolute top-[-245.07%] left-[-267.96%] h-auto w-[509.86%] max-w-none"
      />
    </span>
  )
}
