import PageContainer from '../components/PageContainer'
import SectionHeading from '../components/SectionHeading'
import { stories } from '../content/site'

function Testimonial({ story, featured = false }: { story: (typeof stories)[number]; featured?: boolean }) {
  const { quote, initials, name, description } = story

  return (
    <figure>
      <blockquote className={featured ? 'text-[1.625rem] leading-[1.35] font-semibold tracking-[-0.015em] sm:text-[2rem]' : 'text-lg leading-relaxed'}>
        <p>“{quote}”</p>
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-highlight text-sm font-bold text-secondary">{initials}</span>
        <span>
          <span className="block text-sm font-bold">{name}</span>
          <span className="block text-sm text-muted">{description}</span>
        </span>
      </figcaption>
    </figure>
  )
}

export default function StoriesSection() {
  const [featured, ...others] = stories

  return (
    <section id="stories" aria-labelledby="stories-title" className="bg-canvas">
      <PageContainer className="py-24 lg:py-32">
        <SectionHeading id="stories-title">Peace of mind, on both ends.</SectionHeading>
        <div className="mt-12 grid min-w-0 gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <Testimonial story={featured} featured />
          <div className="space-y-8 border-t border-border pt-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-16">
            {others.map((story) => <Testimonial key={story.name} story={story} />)}
          </div>
        </div>
      </PageContainer>
    </section>
  )
}
