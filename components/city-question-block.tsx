import { ArrowRight } from 'lucide-react'

type CityQuestion = {
  question: string
  answerLead: string
  answer: string
  appLine: string
}

const CITY_QUESTIONS: Partial<Record<string, CityQuestion>> = {
  alicante: {
    question: 'Can you do Alicante without a car?',
    answerLead: 'Yes — base yourself in Ensanche Diputación.',
    answer: 'The beach, station and old town are all walkable, and the castle lift saves your legs in summer. You only need wheels for day trips.',
    appLine: 'Sarah can plan your first Alicante day free. Android only.',
  },
}

const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.roamin10.twa&pcampaignid=web_share'

export function CityQuestionBlock({ citySlug, cityName }: { citySlug: string; cityName: string }) {
  const entry = CITY_QUESTIONS[citySlug]
  if (!entry) return null
  const titleId = `city-question-${citySlug}`

  return (
    <section className="editorial-section city-question" aria-labelledby={titleId}>
      <p className="eyebrow">The {cityName} question</p>
      <h2 id={titleId}>{entry.question}</h2>
      <p className="city-question-answer-label">The short answer</p>
      <p className="city-question-answer">
        <strong>{entry.answerLead}</strong> {entry.answer}
      </p>
      <div className="city-question-handoff">
        <img className="city-question-icon" src="/roamin10-app-icon.png" alt="" width="36" height="36" loading="lazy" />
        <div className="city-question-handoff-body">
          <p className="city-question-handoff-label">In the app</p>
          <p className="city-question-handoff-copy">{entry.appLine}</p>
          <a className="city-question-cta" href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer">
            Get Roamin10 on Google Play <ArrowRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
