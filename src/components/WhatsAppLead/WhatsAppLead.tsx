import styles from './WhatsAppLead.module.css'

const WHATSAPP_URL = 'https://wa.me/5511951957674?text=Ol%C3%A1%21%20Quero%20saber%20mais%20sobre%20as%20forma%C3%A7%C3%B5es%20do%20DevClub.'

export function WhatsAppLead() {
  return <section className={styles.section} aria-label="Contato pelo WhatsApp">
    <div className={styles.lead}>
      <a className={styles.prompt} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp sobre as formações do DevClub">
        <span className={styles.icon} aria-hidden="true"><svg viewBox="0 0 32 32"><path fill="currentColor" d="M16.04 3A12.87 12.87 0 0 0 5.13 22.68L3 29l6.52-2.08A12.94 12.94 0 1 0 16.04 3Zm0 23.58a10.7 10.7 0 0 1-5.46-1.5l-.39-.23-3.87 1.23 1.26-3.77-.25-.39a10.68 10.68 0 1 1 8.71 4.66Zm5.86-8c-.32-.16-1.9-.94-2.2-1.05-.29-.11-.5-.16-.71.16-.21.32-.82 1.05-1 1.26-.19.22-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59a9.63 9.63 0 0 1-1.78-2.22c-.19-.32-.02-.5.14-.66.15-.14.32-.37.48-.56.16-.18.21-.32.32-.53.1-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.35-.25-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.08-1.11 2.64s1.14 3.06 1.3 3.27c.16.21 2.24 3.42 5.42 4.8.76.33 1.35.52 1.81.67.76.24 1.45.21 2 .13.61-.09 1.9-.77 2.17-1.52.26-.74.26-1.38.18-1.51-.08-.14-.29-.22-.61-.38Z" /></svg></span>
        <span>Falar no WhatsApp</span>
      </a>
      <a className={styles.action} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Conversar agora pelo WhatsApp">Conversar agora <span aria-hidden="true">→</span></a>
    </div>
  </section>
}
