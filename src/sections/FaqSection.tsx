import { useState } from 'react'
import closedIcon from '../assets/peartap/faq-closed.svg'
import openIcon from '../assets/peartap/faq-open.svg'
import PageContainer from '../components/PageContainer'
import SectionHeading from '../components/SectionHeading'
import { faqs, supportEmail } from '../content/site'

export default function FaqSection() {
  const [activeFaq, setActiveFaq] = useState<string | null>(faqs[0].id)

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-inverse">
      <PageContainer className="grid gap-10 py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-32">
        <div>
          <SectionHeading id="faq-title">Questions people ask first.</SectionHeading>
          <p className="mt-4 text-lg text-muted">Something else? <a className="font-semibold text-primary hover:underline" href={`mailto:${supportEmail}`}>{supportEmail}</a></p>
        </div>
        <div className="border-t border-border">
          {faqs.map(({ id, question, answer }) => {
            const expanded = activeFaq === id
            const answerId = `answer-${id}`

            return (
              <div key={id} className="border-b border-border">
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={answerId}
                    onClick={() => setActiveFaq(expanded ? null : id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left text-lg font-semibold hover:text-primary sm:text-xl"
                  >
                    {question}
                    <span className="grid size-5 shrink-0 place-items-center">
                      {expanded
                        ? <img src={openIcon} alt="" width="28" height="28" className="max-w-none" />
                        : <img src={closedIcon} alt="" width="20" height="20" />}
                    </span>
                  </button>
                </h3>
                <div id={answerId} hidden={!expanded}>
                  <p className="pb-6 text-lg leading-relaxed text-muted">{answer}</p>
                </div>
              </div>
            )
          })}
        </div>
      </PageContainer>
    </section>
  )
}
