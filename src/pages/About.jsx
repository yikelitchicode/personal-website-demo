import { ArrowRight, Coffee, Code2, HeartHandshake } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import styles from './About.module.css'

const experience = [
  ['現在', 'Programmer', '持續開發、測試和學習，把複雜問題轉化成清晰、可靠而有用的程式。'],
  ['2026', '參與共創明Teen計劃', '認識學員繼聰與一迅，在交流和陪伴中分享所學，也從彼此身上得到新的啟發。'],
  ['持續進行', 'Ivan 的個人博客', '記錄生活、開發過程、學到的知識和技巧，為每一段成長留下可以回望的座標。'],
]

export default function About() {
  return (
    <>
      <PageIntro eyebrow="關於 Ivan" title="寫程式，也認真感受生活。" copy="我是一名 programmer，相信技術的價值不只在於完成需求，也在於連結人、分享知識，並和身邊的人一起成長。" />
      <section className={`section ${styles.profile}`}>
        <div className={`container ${styles.profileGrid}`}>
          <Reveal className={styles.portrait}>
            <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1100&q=85" alt="Ivan 的個人博客作者照片" />
            <span>香港 programmer<br />保持好奇，持續學習</span>
          </Reveal>
          <Reveal className={styles.bio} delay={120}>
            <p className="eyebrow">我的起點</p>
            <h2>技術讓我創造，同行讓我成長。</h2>
            <p>作為 programmer，我享受把問題拆解、尋找規律，再用程式把想法實現的過程。但比起只記住一個答案，我更重視自己如何理解它，以及能否把所學清楚地分享給別人。</p>
            <p>最近參與香港共創明Teen計劃，我很開心認識了繼聰和一迅。這段經歷讓我再次感受到，成長並不是由一個人帶領另一個人前進，而是大家帶著不同經驗，一路互相提問、鼓勵和啟發。</p>
            <Link className="button button-secondary" to="/blog">閱讀我的文章 <ArrowRight size={18} /></Link>
          </Reveal>
        </div>
      </section>
      <section className={`section ${styles.values}`}>
        <div className="container">
          <Reveal><p className="eyebrow">我相信的事</p><h2 className="section-title">學習有方法，<br />成長要有同行者。</h2></Reveal>
          <div className={styles.valueGrid}>
            <Reveal className={styles.value}><HeartHandshake /><h3>互相成就</h3><p>真正的陪伴建基於聆聽和信任。分享自己的經驗，也為對方保留探索答案的空間。</p></Reveal>
            <Reveal className={styles.value} delay={90}><Code2 /><h3>動手實作</h3><p>程式知識只有在實作中才會變得立體。先做出最小一步，再從結果中繼續學習。</p></Reveal>
            <Reveal className={styles.value} delay={180}><Coffee /><h3>記錄日常</h3><p>生活裡的微小觀察同樣值得留下。它們往往是靈感、反思和下一次改變的起點。</p></Reveal>
          </div>
        </div>
      </section>
      <section className={`section ${styles.experience}`}>
        <div className="container">
          <Reveal><p className="eyebrow">現在進行式</p></Reveal>
          {experience.map(([date, role, copy], index) => <Reveal className={styles.role} key={date} delay={index * 70}><span>{date}</span><h3>{role}</h3><p>{copy}</p></Reveal>)}
        </div>
      </section>
    </>
  )
}
