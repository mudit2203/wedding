import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader.jsx'
import Photo from '../components/Photo.jsx'
import { WordReveal } from '../components/Scenery.jsx'
import Reveal from '../components/Reveal.jsx'
import { useInView } from '../hooks/useInView.js'
import { chapters, storyCover } from '../data/story.js'
import './Story.css'

function Chapter({ chapter, index }) {
  const [ref, inView] = useInView({ threshold: 0.3 })
  return (
    <li ref={ref} className={`chapter ${index % 2 ? 'chapter--right' : ''} ${inView ? 'is-in' : ''}`}>
      <span className="chapter__dot" aria-hidden="true" />
      <div className="chapter__text">
        <p className="eyebrow chapter__when">{chapter.when}</p>
        <h2 className="chapter__title">{chapter.title}</h2>
        <WordReveal text={chapter.text} />
      </div>
      {chapter.photo && (
        <div className="chapter__photo">
          <Photo id={chapter.photo} shape="arch" ratio="4 / 5" sizes="(min-width: 52rem) 24rem, 80vw" />
        </div>
      )}
    </li>
  )
}

export default function Story() {
  return (
    <>
      <PageHeader art="rajnigandha" hindi="हमारी कहानी" title="Our Story" intro="The same school, years apart, and one Diwali that changed everything.">
        <Reveal className="story-cover">
          <Photo id={storyCover} shape="arch" ratio="2 / 3" sizes="(min-width: 52rem) 22rem, 78vw" priority />
        </Reveal>
      </PageHeader>

      <section className="section">
        <ol className="timeline container">
          {chapters.map((chapter, index) => (
            <Chapter key={chapter.id} chapter={chapter} index={index} />
          ))}
        </ol>
        <Reveal className="story__end narrow">
          <p className="script story__end-line">and this is only the beginning</p>
          <Link to="/couple" viewTransition className="button button--ghost">
            Meet the bride &amp; groom
          </Link>
        </Reveal>
      </section>
    </>
  )
}
