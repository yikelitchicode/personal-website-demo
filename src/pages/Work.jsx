import { useEffect, useState } from 'react'
import { ArrowUpRight, X, ZoomIn } from 'lucide-react'
import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import styles from './Work.module.css'

const projects = [
  { id: 1, title: '很高興，在共創明Teen遇見你們', category: '共創明Teen', year: '2026', summary: '寫給繼聰和一迅的一篇小記：謝謝你們讓這段同行的旅程，有了更多真誠的對話和新的可能。', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/HK_CWB_%E9%A6%99%E6%B8%AF%E4%B8%AD%E5%A4%AE%E5%9C%96%E6%9B%B8%E9%A4%A8_HKCL_%E8%81%AF%E6%A0%A1%E7%A7%91%E5%AD%B8%E5%B1%95%E8%A6%BD_Joint_School_Science_Exhibition_%E4%BC%8A%E5%88%A9%E6%B2%99%E4%BC%AF%E4%B8%AD%E5%AD%B8%E8%88%8A%E7%94%9F%E6%9C%83%E4%B8%AD%E5%AD%B8_Queen_Elizabeth_School_Old_Students%27_Association_Secondary_School_QESOSASS.JPG/1280px-thumbnail.jpg', accent: '#ffd0d8' },
  { id: 2, title: '把大問題拆成可以開始的小任務', category: '程式開發', year: '2026', summary: '面對陌生技術時，我如何釐清需求、建立最小測試，再一步一步找出可行方向。', image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1400&q=85', accent: '#ffe0c3' },
  { id: 3, title: '教學之前，先學會好好聆聽', category: '共創明Teen', year: '2026', summary: '陪伴不是急著給答案，而是一起看清問題。這是我在交流中重新學到的一件事。', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=85', accent: '#dff2e9' },
  { id: 4, title: '一個實用的 Debug 思考框架', category: '程式開發', year: '2026', summary: '從重現問題、縮小範圍到驗證假設，整理一套讓除錯過程更冷靜、更有效率的方法。', image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1400&q=85', accent: '#eadbff' },
  { id: 5, title: '週末散步：離開螢幕之後', category: '生活札記', year: '2026', summary: '城市裡的一段慢路、幾個沒有目的的片刻，以及重新整理思緒所需要的留白。', image: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1400&q=85', accent: '#ffedb8' },
  { id: 6, title: '寫博客，也是整理自己的方式', category: '生活札記', year: '2026', summary: '輸出不一定要有完整答案。把未完成的理解寫下來，本身就是一次重要的學習。', image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1400&q=85', accent: '#d7ecde' },
]
const filters = ['全部', '共創明Teen', '程式開發', '生活札記']

export default function Work() {
  const [filter, setFilter] = useState('全部')
  const [selected, setSelected] = useState(null)
  const visible = filter === '全部' ? projects : projects.filter((project) => project.category === filter)
  useEffect(() => {
    if (!selected) return undefined
    const close = (event) => event.key === 'Escape' && setSelected(null)
    document.body.style.overflow = 'hidden'; window.addEventListener('keydown', close)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', close) }
  }, [selected])

  return (
    <>
      <PageIntro eyebrow="文章 · 學習 · 生活" title="把學到的，寫成走過的路。" copy="這裡收錄我的程式開發筆記、共創明Teen同行故事和生活札記。不是標準答案，而是每個階段真實的理解與反思。" />
      <section className={`section ${styles.gallery}`}>
        <div className="container">
          <div className={styles.filters} role="group" aria-label="篩選文章分類">
            {filters.map((item) => <button key={item} className={filter === item ? styles.active : ''} onClick={() => setFilter(item)}>{item}</button>)}
          </div>
          <div className={styles.grid}>
            {visible.map((project, index) => (
              <Reveal className={styles.card} key={project.id} delay={(index % 2) * 90}>
                <button onClick={() => setSelected(project)} aria-label={`放大文章「${project.title}」的封面圖片`}>
                  <div className={styles.imageWrap} style={{ background: project.accent }}>
                    <img src={project.image} alt={`文章「${project.title}」的封面`} />
                    <span><ZoomIn size={17} /> 放大</span>
                  </div>
                </button>
                <div className={styles.meta}>
                  <div><p>{project.category} · {project.year}</p><h2>{project.title}</h2><span>{project.summary}</span></div>
                  <ArrowUpRight />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      {selected && (
        <div className={styles.lightbox} role="dialog" aria-modal="true" aria-label={`文章「${selected.title}」的封面圖片`} onMouseDown={(e) => e.target === e.currentTarget && setSelected(null)}>
          <button className={styles.close} onClick={() => setSelected(null)} aria-label="關閉圖片"><X /></button>
          <div className={styles.lightboxInner}>
            <img src={selected.image} alt={`文章「${selected.title}」的放大封面`} />
            <div><strong>{selected.title}</strong><span>{selected.category} · {selected.year}</span></div>
          </div>
        </div>
      )}
    </>
  )
}
