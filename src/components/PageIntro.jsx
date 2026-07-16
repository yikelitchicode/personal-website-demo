import Reveal from './Reveal'
import styles from './PageIntro.module.css'

export default function PageIntro({ eyebrow, title, copy, children }) {
  return (
    <section className={styles.intro}>
      <div className="container">
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p>{copy}</p>
          {children}
        </Reveal>
      </div>
      <span className={styles.sun} aria-hidden="true" />
    </section>
  )
}
