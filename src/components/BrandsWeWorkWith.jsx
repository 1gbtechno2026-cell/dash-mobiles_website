import { motion } from 'framer-motion'
import Reveal from './Reveal'
import dashmobilesLogo from '../assets/brands/DASHMOBILES_LOGO.png'
import appleLogo from '../assets/Brand_logo/aPPLE.webp'
import samsungLogo from '../assets/Brand_logo/samsung_logo.webp'
import oneplusLogo from '../assets/Brand_logo/oneplus_logo.webp'
import vivoLogo from '../assets/Brand_logo/vivo_logo.webp'
import oppoLogo from '../assets/Brand_logo/oppo_logo.webp'
import miLogo from '../assets/Brand_logo/mi_logo.webp'
import realmeLogo from '../assets/Brand_logo/realme_logo.webp'
import motorolaLogo from '../assets/Brand_logo/Motorola_logo.webp'
import pocoLogo from '../assets/Brand_logo/Poco_logo.webp'
import iqooLogo from '../assets/Brand_logo/iqoo_loqo.webp'
import pixelLogo from '../assets/Brand_logo/pixel_logo.webp'
import './BrandsWeWorkWith.css'

// Single source of truth: add / remove / reorder brands here. The orbit, the
// name pills and the scrolling strip all render from this list, and the orbit
// spaces and sizes its nodes automatically for however many brands there are.
const brands = [
  { name: 'Apple', logo: appleLogo },
  { name: 'Samsung', logo: samsungLogo },
  { name: 'OnePlus', logo: oneplusLogo },
  { name: 'vivo', logo: vivoLogo },
  { name: 'Oppo', logo: oppoLogo },
  { name: 'Xiaomi', logo: miLogo },
  { name: 'Realme', logo: realmeLogo },
  { name: 'Motorola', logo: motorolaLogo },
  { name: 'Poco', logo: pocoLogo },
  { name: 'iQOO', logo: iqooLogo },
  { name: 'Google Pixel', logo: pixelLogo },
]

function BrandOrbit() {
  const nodeRadius = 38
  const lineRadius = 26
  // keep neighbouring nodes from touching, whatever the brand count
  const nodeSize = Math.min(23, 2 * nodeRadius * Math.sin(Math.PI / brands.length) * 0.92)
  const angleOf = (i) => (i / brands.length) * Math.PI * 2 - Math.PI / 2

  return (
    <div className="bw-orbit" style={{ '--bw-node': `${nodeSize}%` }}>
      <svg className="bw-orbit-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {brands.map((brand, i) => (
          <line
            key={brand.name}
            x1="50"
            y1="50"
            x2={50 + lineRadius * Math.cos(angleOf(i))}
            y2={50 + lineRadius * Math.sin(angleOf(i))}
            className="bw-orbit-line"
          />
        ))}
      </svg>
      <div className="bw-orbit-center">
        <img src={dashmobilesLogo} alt="Dashmobiles" />
      </div>
      {brands.map((brand, i) => (
        <div
          key={brand.name}
          className="bw-orbit-node-wrap"
          style={{
            left: `${50 + nodeRadius * Math.cos(angleOf(i))}%`,
            top: `${50 + nodeRadius * Math.sin(angleOf(i))}%`,
          }}
        >
          <motion.div
            className="bw-orbit-node"
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.2, transition: { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] } }}
            viewport={{ once: true, margin: '-10%' }}
            transition={{ duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src={brand.logo} alt={brand.name} loading="lazy" />
          </motion.div>
        </div>
      ))}
    </div>
  )
}

function BrandMarquee() {
  // Track is rendered twice; the CSS animation moves it by exactly one copy so
  // the loop is seamless. Second copy is hidden from assistive tech.
  const renderSet = (hidden) =>
    brands.map((brand) => (
      <li className="bw-chip" key={`${hidden ? 'b' : 'a'}-${brand.name}`} aria-hidden={hidden || undefined}>
        <img src={brand.logo} alt={hidden ? '' : brand.name} loading="lazy" />
      </li>
    ))

  return (
    <div className="bw-marquee" aria-label="Brands we work with">
      <ul className="bw-marquee-track">
        {renderSet(false)}
        {renderSet(true)}
      </ul>
    </div>
  )
}

function BrandsWeWorkWith() {
  return (
    <section className="section section--soft bw-section">
      <div className="container">
        <div className="bw-grid">
          <Reveal className="bw-copy">
            <span className="eyebrow">Brands We Work With</span>
            <h2>Every Leading Brand. One Distribution Partner.</h2>
            <p>
              Dashmobiles distributes new smartphones and consumer electronics from the world&rsquo;s
              leading brands &mdash; giving distributors and business partners a single, dependable
              source for large-volume B2B supply.
            </p>
            <ul className="bw-names">
              {brands.map((brand) => (
                <li key={brand.name}>{brand.name}</li>
              ))}
            </ul>
          </Reveal>
          <div className="bw-visual">
            <BrandOrbit />
          </div>
        </div>
      </div>
      <Reveal className="bw-marquee-wrap" delay={0.1}>
        <BrandMarquee />
      </Reveal>
    </section>
  )
}

export default BrandsWeWorkWith
