import PageHero from '../components/PageHero'
import CtaBanner from '../components/CtaBanner'
import Reveal from '../components/Reveal'
import usePageTitle from '../hooks/usePageTitle'
import shashwatAgarwalPhoto from '../assets/leadership/shashwat-agarwal.jpg'
import anupamaGuptaPhoto from '../assets/leadership/anupama-gupta.jpeg'
import './Leadership.css'

const leaders = [
  {
    name: 'Shashwat Agarwal',
    role: 'Founder & CEO, Dashmobiles Private Limited',
    photo: shashwatAgarwalPhoto,
    bio: 'As the CEO of Dashmobiles, Shashwat is the architect of our mission to build a powerful, future-ready B2B electronics distribution ecosystem connecting technology products with markets across India. With a focus on sustainable growth and cutting-edge performance, he drives our strategic initiatives and ensures our team remains at the forefront of the industry. His leadership continues to shape Dashmobiles into a brand synonymous with quality, reliability and forward-thinking innovation.',
  },
  {
    name: 'Anupama Gupta',
    role: 'Director, Dashmobiles Private Limited',
    photo: anupamaGuptaPhoto,
    bio: "As a key member of the leadership team, Anupama Gupta plays an important role in shaping the company's strategic direction and business growth. With a focus on innovation, operational excellence, and strong business relationships, she contributes to building a reliable and future-focused organisation.",
  },
]

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
}

function LeaderCard({ name, role, photo, bio, delay = 0 }) {
  const photoEl = photo ? (
    <img className="leader-photo" src={photo} alt={name} />
  ) : (
    <span className="leader-initials">{initials(name)}</span>
  )

  if (bio) {
    return (
      <Reveal as="div" className="leader-card leader-card--bio" delay={delay}>
        {photoEl}
        <div className="leader-card-body">
          <h3>{name}</h3>
          <p>{role}</p>
          <p className="leader-bio">{bio}</p>
        </div>
      </Reveal>
    )
  }

  return (
    <Reveal as="div" className="leader-card" delay={delay}>
      {photoEl}
      <h3>{name}</h3>
      <p>{role}</p>
    </Reveal>
  )
}

function Leadership() {
  usePageTitle('Leadership')

  return (
    <>
      <PageHero
        eyebrow="Leadership"
        title="Visionary Leadership. Experienced Direction. Shared Ambition."
        text="Our leadership brings together business experience, market understanding, entrepreneurial thinking and a shared commitment to building sustainable and scalable enterprises."
      />

      <section className="section">
        <div className="container">
          <Reveal className="section-head">
            <span className="eyebrow">Our Leadership</span>
            <h2>Meet Our Leadership Team</h2>
            <p>
              Together, our leadership is focused on building a modern, agile and scalable B2B
              electronics distribution enterprise with strong relationships across the Indian market.
            </p>
          </Reveal>
          <div className="leader-grid">
            {leaders.map((leader, index) => (
              <LeaderCard key={leader.name} {...leader} delay={index * 0.08} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Why Partner With Dashmobiles?"
        text="Proven business scale, a strong distribution network and experienced leadership focused on scale, execution and long-term business development."
        secondary={{ to: '/vision-mission', label: 'Our Vision & Values' }}
      />
    </>
  )
}

export default Leadership
