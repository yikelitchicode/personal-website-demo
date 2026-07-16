import { useState } from 'react'
import { ArrowUpRight, CheckCircle2, Mail } from 'lucide-react'
import PageIntro from '../components/PageIntro'
import Reveal from '../components/Reveal'
import styles from './Contact.module.css'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const submit = (event) => { event.preventDefault(); setSent(true) }
  return (
    <>
      <PageIntro eyebrow="聯絡 Ivan" title="有想法，就來聊聊吧。" copy="無論是程式開發、學習心得、共創明Teen，還是一段生活感受，都歡迎寫信和我分享。每一次真誠交流，都可能是新想法的開始。" />
      <section className={`section ${styles.contact}`}>
        <div className={`container ${styles.grid}`}>
          <Reveal>
            {sent ? (
              <div className={styles.success} role="status"><CheckCircle2 /><h2>訊息已收到。</h2><p>謝謝你的留言，我會仔細閱讀並盡快回覆。期待認識你的故事和想法。</p><button className="text-link" onClick={() => setSent(false)}>再寫一則訊息 <ArrowUpRight size={17} /></button></div>
            ) : (
              <form onSubmit={submit} className={styles.form}>
                <div className={styles.field}><label htmlFor="name">你的名字</label><input id="name" name="name" autoComplete="name" placeholder="怎樣稱呼你？" required /></div>
                <div className={styles.field}><label htmlFor="email">電郵地址</label><input id="email" type="email" name="email" autoComplete="email" placeholder="name@example.com" required /></div>
                <div className={styles.field}><label htmlFor="project">想聊甚麼？</label><select id="project" name="project" defaultValue=""><option value="" disabled>選擇一個主題</option><option>程式開發與技術</option><option>學習與成長</option><option>共創明Teen計劃</option><option>生活分享</option><option>其他想法</option></select></div>
                <div className={styles.field}><label htmlFor="message">你的訊息</label><textarea id="message" name="message" rows="6" placeholder="寫下你的想法、問題，或最近正在經歷的事情……" required /></div>
                <button className="button button-primary" type="submit">送出訊息 <ArrowUpRight size={18} /></button>
              </form>
            )}
          </Reveal>
          <Reveal className={styles.aside} delay={120}>
            <div className={styles.note}><Mail /><p>也可以直接寫電郵</p><a href="mailto:hello@ivan.blog">hello@ivan.blog</a></div>
            <div><p className="eyebrow">歡迎交流</p><ul><li>程式開發與除錯經驗</li><li>學習方法與知識整理</li><li>共創明Teen同行感受</li><li>生活、成長與新嘗試</li></ul></div>
            <div><p className="eyebrow">回覆時間</p><p>我會在工作和生活之間找一個安靜的時刻閱讀，通常會在兩個工作天內回覆。</p></div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
