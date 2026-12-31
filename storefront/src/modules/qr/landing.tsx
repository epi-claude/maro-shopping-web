import Image from "next/image"
import { address, directions, journeys, shop, whatsapp, type Placement } from "./config"
import Events from "./events"
import styles from "./landing.module.css"

export default function Landing({ placement }: { placement: Placement }) {
  const counter = placement === "c"
  const view = journeys[placement]
  const online = <a data-action="shop" href={shop.home}>Shop online</a>
  return (
    <div className={styles.wrap}>
      <article className={styles.page} aria-labelledby="qr-heading">
        <Events placement={placement} />
        <header>
          <Image src={shop.logo} width={40} height={40} alt="" priority />
          {shop.name}
        </header>
        <Image className={styles.hero} alt="" src={view.image} priority
          width={1080} height={720} sizes="(max-width: 480px) 100vw, 480px" />
        <section>
          <h1 id="qr-heading">{view.title}</h1>
          <p>{view.description}</p>
          <a className={styles.primary} data-action={counter ? "vip_request" : "enquiry"}
            href={whatsapp(placement)} aria-describedby="qr-help">
            {view.action}<span aria-hidden="true">↗</span>
          </a>
          <small id="qr-help">{view.help}</small>
          <nav aria-label="Store">
            {counter ? <a data-action="contact" href="/api/qr/contact" download="Maro.Shopping.vcf">Save our contact</a> : online}
            {counter ? online : <a data-action="directions" href={directions}>Get directions</a>}
          </nav>
        </section>
        <footer>
          <div>{address}</div>
          <a data-action="call" href={"tel:" + shop.phone}>{shop.displayPhone}</a>
          <nav aria-label="Social media">
            {Object.entries(shop.social).map(([label, href]) =>
              <a key={label} data-action={label} href={href}>{label}</a>)}
          </nav>
        </footer>
      </article>
    </div>
  )
}
