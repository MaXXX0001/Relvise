import { useState, useEffect, useRef } from 'react';
import Modal from '../components/Modal';
import useCountUp from '../hooks/useCountUp';

const statsItems = [
  { img: '1', target: 972, suffix: ' +', text: 'Consumer Products' },
  { img: '2', target: 181, suffix: ' +', text: 'Financial Services' },
  { img: '3', target: 98,  suffix: '%',  text: 'Ecology' },
  { img: '4', target: 746, suffix: ' +', text: 'Business & Finance' },
];

function StatCounter({ target, suffix, isRunning }) {
  const count = useCountUp(target, 2000, isRunning);
  return <>{count}{suffix}</>;
}

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [statsStarted, setStatsStarted] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStatsStarted(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <main>
      {/* Intro */}
      <section className="page__intro intro">
        <div className="conteiner">
          <div className="intro__inner">
            <div className="intro__text intro-text">
              <div className="intro-text__title anim-item anim-no-hide">Financial &amp; Consulting Solutions</div>
              <div className="intro-text__suptitle anim-item anim-no-hide">We understand how large systems behave, yet we also grasp the nuances at a smaller scale.</div>
            </div>
            <div className="intro__buttons intro-buttons">
              <button className="intro-buttons__button intro-buttons__button_orange" onClick={() => setModalOpen(true)}>
                Get a Consultation
              </button>
              <a className="intro-buttons__button intro-buttons__button_blue" href="#">Learn More</a>
            </div>
          </div>
        </div>
        <div className="intro__image ibg"><img src="/source/img/intro/intro.jpg" alt="Intro" /></div>
      </section>

      {/* Services */}
      <section className="page__services services">
        <div className="conteiner">
          <div className="services__inner">
            <div className="services__column">
              <div className="services__item services-item">
                <div className="services-item__img"><img src="/source/img/services/cards/environmental.svg" alt="Environmental Consulting" /></div>
                <div className="services-item__title">Environmental Consulting</div>
                <div className="services-item__text">We focus on ergonomics and adapt to your workflows seamlessly.</div>
              </div>
            </div>
            <div className="services__column">
              <div className="services__item services-item">
                <div className="services-item__img"><img src="/source/img/services/cards/finance.svg" alt="Finance & Consulting" /></div>
                <div className="services-item__title">Finance &amp; Consulting</div>
                <div className="services-item__text">Just tell us what you have in mind and we will help you reach the result.</div>
              </div>
            </div>
            <div className="services__column">
              <div className="services__item services-item services__item_blue">
                <div className="services-item__img"><img src="/source/img/services/cards/services.svg" alt="Financial Services Consulting" /></div>
                <div className="services-item__title">Financial Services Consulting</div>
                <div className="services-item__text">A fast solution for complex challenges.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="page__statistik statistik">
        <div className="conteiner">
          <div className="statistik__header block-header">
            <div className="block-header__title anim-item anim-no-hide">Creating a Better Experience</div>
            <div className="block-header__suptitle anim-item anim-no-hide">We help resolve the conflict between two major directions of classical physics: Newtonian mechanics and quantum theory.</div>
          </div>
          <div className="statistik__inner" ref={statsRef}>
            {statsItems.map(s => (
              <div key={s.img} className="statistik__column">
                <div className="statistik__item statistik-item">
                  <div className="statistik-item__img"><img src={`/source/img/statistik/${s.img}.png`} alt={s.text} /></div>
                  <div className="statistik-item__number">
                    <StatCounter target={s.target} suffix={s.suffix} isRunning={statsStarted} />
                  </div>
                  <div className="statistik-item__text">{s.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practice */}
      <section className="page__practice practice">
        <div className="conteiner">
          <div className="practice__header block-header">
            <div className="block-header__title anim-item anim-no-hide">Case Studies</div>
            <div className="block-header__suptitle anim-item anim-no-hide">We help resolve the conflict between two major directions of classical physics: Newtonian mechanics.</div>
          </div>
          <div className="practice__inner">
            {[
              { img: '1', title: 'A Single Source of Truth', text: 'Newton believed light consisted of particles, but this was later disproved.' },
              { img: '2', title: 'The Fastest Way to Organise', text: 'Quantum mechanics describes the behaviour of matter at the smallest scales.' },
              { img: '3', title: 'The Fastest Way to Act', text: 'It describes a universe made of bodies in motion.' },
              { img: '4', title: 'Work Together More Effectively', text: 'Ultimately they arrived at a consistent description of behaviour.' },
            ].map(p => (
              <div key={p.img} className="practice__column">
                <div className="practice__item practice-item">
                  <div className="practice-item__content">
                    <div className="practice-item__title"><a href="#">{p.title}</a></div>
                    <div className="practice-item__text">{p.text}</div>
                  </div>
                  <div className="practice-item__img ibg">
                    <img src={`/source/img/practice/${p.img}.jpg`} alt={p.title} />
                    <div className="practice-item__img_hover"><a href="#">Read More</a></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="page__aboutwe aboutwe">
        <div className="conteiner">
          <div className="aboutwe__header block-header">
            <div className="block-header__title anim-item anim-no-hide">Who We Are</div>
            <div className="block-header__suptitle anim-item anim-no-hide">We help resolve the conflict between two major directions of classical physics: Newtonian mechanics.</div>
          </div>
          <div className="aboutwe__inner aboutwe-items">
            <div className="aboutwe-items__video">
              <iframe src="https://www.youtube.com/embed/vDYP6AKw8bk" title="YouTube Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>
            </div>
            <div className="aboutwe-items__text aboutwe-text">
              <div className="aboutwe-text__block-header header-block">
                <div className="header-block__title">Most Trusted in the Industry</div>
                <div className="header-block__suptitle">Most calendars are designed for teams. Slate is designed for freelancers who want a simple way to manage their schedule.</div>
              </div>
              <div className="aboutwe-text__characteristic characteristic">
                <div className="characteristic__item characteristic-item">
                  <div className="characteristic-item__img"><img src="/source/img/aboutwe/1.svg" alt="Icon" /></div>
                  <div className="characteristic-item__content characteristic-item-content">
                    <div className="characteristic-item-content__text">A Fast Solution for Your Team</div>
                    <div className="characteristic-item-content__suptext">Details that matter at a smaller scale…</div>
                  </div>
                </div>
                <div className="characteristic__item characteristic-item">
                  <div className="characteristic-item__img"><img src="/source/img/aboutwe/2.svg" alt="Icon" /></div>
                  <div className="characteristic-item__content characteristic-item-content">
                    <div className="characteristic-item-content__text">An Approach You Can Trust</div>
                    <div className="characteristic-item-content__suptext">Details that matter at a smaller scale…</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Companies */}
      <section className="page__companies companies">
        <div className="companies__conteiner conteiner">
          <div className="companies__inner">
            {[1,2,3,4,5,6].map(n => (
              <div key={n} className="companies__item">
                <img src={`/source/img/companies/${n}.svg`} alt={`Partner ${n}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subscribe */}
      <section className="page__subscribe subscribe">
        <div className="conteiner conteiner_subscribe">
          <div className="subscribe__inner">
            <div className="subscribe__items subscribe-items">
              <div className="subscribe-items__text">Subscribe to the Latest News</div>
              <form className="subscribe-items__form form-items" onSubmit={e => e.preventDefault()}>
                <input className="form-items__search" type="email" name="q" placeholder="Your email address" aria-label="Your email address" required />
                <button className="form-items__button" type="submit">Subscribe</button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Support */}
      <section className="page__support support">
        <div className="conteiner">
          <div className="support__header block-header">
            <div className="block-header__title anim-item anim-no-hide">Get in Touch</div>
            <div className="block-header__suptitle anim-item anim-no-hide">We help resolve the conflict between two major directions of classical physics: Newtonian mechanics.</div>
          </div>
          <div className="support__inner support-cards">
            {[
              { img: 'phone', label: 'Phone' },
              { img: 'location', label: 'Location' },
              { img: 'message', label: 'Message' },
            ].map((s, i) => (
              <div key={i} className={`support-cards__colums${i === 1 ? ' support-cards__colums_blue' : ''}`}>
                <div className="support-cards__items support-cards-item">
                  <div className="support-cards-item__img"><img src={`/source/img/support/${s.img}.svg`} alt={s.label} /></div>
                  <div className="support-cards-item__contact">
                    <a href="mailto:georgia.young@example.com" className="support-cards-item__contact support-cards-item__contact_email">georgia.young@example.com</a>
                    <a href="mailto:georgia.young@ple.com" className="support-cards-item__contact support-cards-item__contact_email">georgia.young@ple.com</a>
                  </div>
                  <div className="support-cards-item__text">Get Support</div>
                  <a className="support-cards-item__button" href="#">Send a Request</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="page__contact contact">
        <div className="conteiner">
          <div className="contact__inner">
            <div className="contact__items contact-item">
              <div className="contact-item__text contact-item-text">
                <div className="contact-item-text__title anim-item anim-no-hide">A Consulting Agency for Your Business</div>
                <div className="contact-item-text__suptitle anim-item anim-no-hide">A fast solution for complex challenges</div>
              </div>
              <a className="contact-item__buttom" href="#">Contact Us</a>
            </div>
          </div>
        </div>
      </section>

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </main>
  );
}
