import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import ParticleCanvas from '../components/ParticleCanvas'
import Reveal from '../components/Reveal'
import styles from './Home.module.css'

const chapters = [
  { no: '01', title: '用程式解決真實問題', copy: '我喜歡把複雜的需求拆成清楚的小步驟，透過程式、測試與持續迭代，讓想法逐漸成為真正可用的工具。', tag: '程式開發 · 實作' },
  { no: '02', title: '在陪伴中互相學習', copy: '參與香港共創明Teen計劃後，我很開心認識了繼聰和一迅。每一次交流不只是分享知識，也讓我重新理解耐心、信任與成長。', tag: '共創明Teen · 同行' },
  { no: '03', title: '把生活寫成可回望的紀錄', copy: '這裡會留下開發筆記、學習心得和日常片段。希望每次整理都能令知識更清晰，也在日後提醒自己走過的路。', tag: '生活札記 · 反思' },
]

const work = [
  { title: '在共創明Teen遇見繼聰與一迅', type: '共創明Teen · 成長紀錄', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/HK_CWB_%E9%A6%99%E6%B8%AF%E4%B8%AD%E5%A4%AE%E5%9C%96%E6%9B%B8%E9%A4%A8_HKCL_%E8%81%AF%E6%A0%A1%E7%A7%91%E5%AD%B8%E5%B1%95%E8%A6%BD_Joint_School_Science_Exhibition_%E4%BC%8A%E5%88%A9%E6%B2%99%E4%BC%AF%E4%B8%AD%E5%AD%B8%E8%88%8A%E7%94%9F%E6%9C%83%E4%B8%AD%E5%AD%B8_Queen_Elizabeth_School_Old_Students%27_Association_Secondary_School_QESOSASS.JPG/1280px-thumbnail.jpg', color: '#ffd1d9' },
  { title: 'Programmer 的學習方法：由問題開始', type: '程式開發 · 學習筆記', image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=85', color: '#ffe2c7' },
]

export default function Home() {
  const heroRef = useRef(null)
  useEffect(() => {
    let frame
    const update = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const value = Math.min(window.scrollY, 700)
        heroRef.current?.style.setProperty('--parallax', `${value}px`)
      })
    }
    window.addEventListener('scroll', update, { passive: true })
    return () => { window.removeEventListener('scroll', update); cancelAnimationFrame(frame) }
  }, [])
  return (
    <>
      <section className={styles.hero} ref={heroRef}>
        <ParticleCanvas />
        <span className={styles.orbitOne} aria-hidden="true" />
        <span className={styles.orbitTwo} aria-hidden="true" />
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.status}><span /> 正在參與香港共創明Teen計劃</div>
          <h1>你好，我是 Ivan。<br />一個持續學習的 <em>programmer。</em></h1>
          <p>這是我的個人博客，記錄程式開發的知識與技巧、生活中的小發現，以及和繼聰、一迅在共創明Teen旅程中一起學習和成長的故事。</p>
          <div className={styles.heroActions}>
            <Link className="button button-primary" to="/blog">閱讀最新文章 <ArrowRight size={18} /></Link>
            <a className="button button-secondary" href="#story">認識這段旅程 <ArrowDown size={18} /></a>
          </div>
        </div>
        <div className={styles.sticker}><Sparkles /> 一起學習<br />一起成長</div>
      </section>

      <section className={`section ${styles.story}`} id="story">
        <div className="container">
          <Reveal><p className="eyebrow">Ivan 的三個日常關鍵字</p><h2 className="section-title">寫程式，也寫下沿途的風景。</h2></Reveal>
          <div className={styles.timeline}>
            {chapters.map((item, index) => (
              <Reveal key={item.no} className={styles.chapter} delay={index * 100}>
                <div className={styles.number}>{item.no}</div>
                <div><span>{item.tag}</span><h3>{item.title}</h3><p>{item.copy}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.featured}`}>
        <div className="container">
          <Reveal className={styles.sectionHead}>
            <div><p className="eyebrow">近期文章</p><h2 className="section-title">最近在想，也在學的事。</h2></div>
            <Link className="text-link" to="/blog">查看所有文章 <ArrowRight size={18} /></Link>
          </Reveal>
          <div className={styles.workGrid}>
            {work.map((item, index) => (
              <Reveal className={styles.project} key={item.title} delay={index * 120}>
                <Link to="/blog" aria-label={`閱讀文章：${item.title}`}>
                  <div className={styles.projectImage} style={{ background: item.color }}><img src={item.image} alt="" /></div>
                  <div className={styles.projectMeta}><div><h3>{item.title}</h3><p>{item.type}</p></div><ArrowRight /></div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.invite}>
        <div className="container"><Reveal><p>成長從來不是一個人的事。</p><h2>願我們保持好奇，在路上彼此照亮。</h2><Link className="button button-secondary" to="/about">認識 Ivan 與共創明Teen <ArrowRight size={18} /></Link></Reveal></div>
      </section>
    </>
  )
}
