import Image from 'next/image'
import type { ReactNode } from 'react'
import styles from './portfolio.module.css'
import { about, brandStrategy, concepts, contact, editorialIntro, metrics, projects, skoob, writing } from '@/content'

// Serve fresh homepage markup on every request so mobile webviews don't revive
// an older, statically cached hero after a deployment.
export const dynamic = 'force-dynamic'

function Label({ children }: { children: ReactNode }) {
  return <p className={styles.label}>{children}</p>
}

function SectionHeading({ number, title, id }: { number: string; title: string; id: string }) {
  return (
    <div className={styles.sectionHeading} id={id}>
      <span>{number}</span>
      <h2>{title}</h2>
      <i aria-hidden="true" />
    </div>
  )
}

function Artwork({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`${styles.artwork} ${className}`}>
      <Image src={src} alt={alt} fill sizes="(max-width: 700px) 90vw, 420px" unoptimized />
    </div>
  )
}

function PodcastProject({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className={styles.podcast}>
      <Artwork src={project.image} alt={project.imageAlt} className={styles.podcastImage} />
      <div className={styles.podcastContent}>
        <div className={styles.projectMeta}><span>{project.number} / {project.type}</span><a href={project.href} target="_blank" rel="noreferrer">Listen ↗</a></div>
        <h3>{project.title}</h3>
        <details className={styles.disclosure}>
          <summary>Episode architecture <span>+</span></summary>
          <ol className={styles.episodes}>
            {project.episodes.map((episode) => (
              <li key={episode[0]}><strong>{episode[0]}</strong><em>{episode[1]}</em><p>{episode[2]}</p></li>
            ))}
          </ol>
        </details>
        <details className={styles.disclosure}>
          <summary>Script development <span>+</span></summary>
          {project.developmentIntro && <p className={styles.developmentIntro}>{project.developmentIntro}</p>}
          <ul className={styles.development}>{project.development.map((item) => <li key={item}>- {item}</li>)}</ul>
        </details>
      </div>
    </article>
  )
}

type SkoobGroup = {
  genre: string
  icon?: string
  items: Array<{ title: string; href: string; tags: string[]; description: string }>
}

function SkoobShelf({ title, groups, columns }: { title: string; groups: SkoobGroup[]; columns: 'three' | 'four' }) {
  return (
    <div className={`${styles.skoobShelf} ${columns === 'four' ? styles.skoobShelfFour : ''}`}>
      <div className={styles.skoobShelfHeading}><Label>{title}</Label><span>↘</span></div>
      <div className={styles.skoobColumns}>
        {groups.map((group) => (
          <section className={styles.skoobColumn} key={`${title}-${group.genre}`}>
            <h4 className={styles.skoobCategory}>
              {group.icon && <Image className={styles.skoobCategoryIcon} src={group.icon} alt="" width={34} height={34} sizes="34px" />}
              <span>{group.genre}</span>
            </h4>
            <div className={styles.skoobItems}>
              {group.items.map((item) => (
                <details className={styles.skoobItem} key={item.title}>
                  <summary><strong>{item.title}</strong><span aria-hidden="true">+</span></summary>
                  <div className={styles.skoobItemBody}>
                    <ul className={styles.skoobTags}>{item.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
                    <span className={styles.skoobDescription}>{item.description}</span>
                    <a className={styles.skoobListen} href={item.href} target="_blank" rel="noreferrer">Listen ↗</a>
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}

export default function RedesignPreview() {
  const [beforeWhy, afterWhy] = about.opener.split('why')
  const [betweenWhyAndHow, afterHow] = afterWhy.split('how')
  const editorialItems = writing.filter((item) => item.category === 'Editorial & Long-form')

  return (
    <div className={styles.site}>
      <header className={styles.header}>
        <a href="#top" className={styles.logo} aria-label="Vaishnavi Desai home">VD<span>.</span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a><a href="#work">Selected work</a><a href="#lab">Concept lab</a><a href="#contact">Contact</a>
        </nav>
        <a className={styles.talk} href={`mailto:${contact.email}`}>Let’s talk <span>↗</span></a>
      </header>

      <main id="top" className={styles.main}>
        <section className={styles.hero}>
          <div className={styles.heroTop}><Label>Creative Content Strategy · Editorial · Research · Storytelling</Label></div>
          <div className={styles.heroBody}>
            <div className={styles.heroText}>
              <h1>Stories <i>&</i><br />Strategies<span>.</span></h1>
              <p className={styles.name}>Vaishnavi Desai</p>
            </div>
            <div className={styles.heroVisual}>
              <div className={`${styles.artwork} ${styles.portrait}`}>
                <img src="/images/vaishnavi-desai-hero-2026.jpg" alt="Vaishnavi Desai" />
              </div>
              <div className={styles.imageNote}><span>Vaishnavi Desai</span><span>Scroll to explore ↓</span></div>
            </div>
          </div>
          <div className={styles.heroFoot}><span>Stories & Strategies</span><a href="#work">Selected work <b>↓</b></a></div>
        </section>

        <section className={styles.about} id="about">
          <SectionHeading number="01" title="Inside my mind" id="about-heading" />
          <div className={styles.aboutIntro}>
            <h2>{beforeWhy}<i>why</i>{betweenWhyAndHow}<i>how</i>{afterHow}</h2>
            <p>{about.intro}</p>
          </div>
          <div className={styles.aboutFoot}>
            <div><Label>Forever curious about</Label><div className={styles.tags}>{about.interests.map((interest) => <span key={interest}>{interest}</span>)}</div></div>
            <div className={styles.anatomy}><Label>The anatomy of my work</Label>{about.anatomy.map(([label, detail]) => <p key={label}><b>{label}</b><span>{detail}</span></p>)}</div>
          </div>
        </section>

        <section className={styles.work} id="work">
          <SectionHeading number="02" title="Selected work" id="work-heading" />
          <div className={styles.workLead}><h2>Selected<br /><i>Work.</i></h2></div>
          <section className={styles.skoobIntro}>
            <Label>{skoob.title}</Label>
            <p>{skoob.description}</p>
          </section>
          <SkoobShelf title="Non-fiction shows" groups={skoob.shows} columns="three" />
          <SkoobShelf title="Non-fiction podcasts" groups={skoob.podcasts} columns="four" />
          <div className={styles.subsection}><Label>Non-fiction show scripts</Label><div className={styles.podcastList}>{projects.map((project) => <PodcastProject project={project} key={project.id} />)}</div></div>
          <div className={styles.writingGroup}>
            <div className={styles.subsectionTitle}><Label>Editorial & long-form</Label><h3>Editorial &<br /><i>Long-form</i></h3></div>
          <div><div className={styles.editorialIntro}>{editorialIntro.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div><div className={styles.writingRows}>{editorialItems.map((item, i) => <a className={`${styles.writingRow} ${item.image ? '' : styles.writingRowPlain}`} href={item.href} target="_blank" rel="noreferrer" key={item.title}>
              <span className={styles.rowNumber}>0{i + 1}</span>{item.image && <Artwork src={item.image} alt={item.imageAlt ?? ''} className={styles.writingImage} />}<span className={styles.writingText}><strong>{item.title}</strong><small>{item.description}</small></span><span className={styles.outbound}>{item.action} ↗</span>
            </a>)}</div></div>
          </div>
          <section className={styles.brandGroup} aria-labelledby="brand-strategy-title">
            <header className={styles.brandHeading}><h2 id="brand-strategy-title">Brand & 360°<br /><i>Content Strategy.</i></h2></header>
            <div className={styles.brandIntro}>
              <p className={styles.brandStatement}>{brandStrategy.intro[0]}</p>
              <div>{brandStrategy.intro.slice(1).map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
            </div>
            <section className={styles.brandSubgroup} aria-labelledby="skoob-ecosystem-title">
              <h3 id="skoob-ecosystem-title">{brandStrategy.skoobTitle}</h3>
              <p>{brandStrategy.skoobIntro}</p>
              <h4>My involvement included:</h4>
              <ul className={styles.development}>{brandStrategy.involvement.map((item) => <li key={item}>- {item}</li>)}</ul>
            </section>
            <section className={styles.otherBrand} aria-labelledby="other-brand-title">
              <div className={styles.otherBrandHeading}><h3 id="other-brand-title">Other Brand Projects</h3></div>
              <div className={styles.brandRows}>{writing.filter((item) => item.category === 'Website Content').map((item) => <a href={item.href} target="_blank" rel="noreferrer" key={item.title} className={styles.brandRow}>
                {item.image ? <Artwork src={item.image} alt={item.imageAlt} className={styles.brandImage} /> : <div className={`${styles.brandImage} ${styles.brandPlaceholder}`} aria-hidden="true"><span>Strategy<br />& content</span></div>}<h4>{item.title}</h4><p>{item.description}</p><span className={styles.outbound}>{item.action} ↗</span>
              </a>)}</div>
            </section>
          </section>
        </section>

        <section className={styles.lab} id="lab">
          <SectionHeading number="03" title="Concept lab" id="lab-heading" />
          <div className={styles.labLead}><h2>Concept<br /><i>Lab.</i></h2></div>
          <div className={styles.labIntro}><p>Not every idea starts with a brief.</p><p>Some begin with a question, an observation or a random thought that refuses to leave.</p><p>This is where I experiment with original concepts, narrative possibilities, characters and worlds - exploring ideas that could become something bigger.</p></div>
          <div className={styles.conceptList}>{[concepts.fifth, concepts.vanity].map((concept, i) => <article className={styles.concept} key={concept.title}>
            <div className={styles.conceptNumber}>0{i + 1}</div><div className={styles.conceptBody}><Label>{concept.label}</Label><h3>{concept.title}</h3><p className={styles.hook}>{concept.hook}</p><p>{concept.description}</p><details className={styles.disclosure}><summary>My creative process <span>+</span></summary>{concept.process.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<h4 className={styles.conceptProcessTitle}>{concept.processTitle}</h4><ul className={styles.development}>{concept.exploring.map((item) => <li key={item}>- {item}</li>)}</ul></details>{'href' in concept && typeof concept.href === 'string' && <a href={concept.href} target="_blank" rel="noreferrer" className={styles.textLink}>View the first two episodes ↗</a>}</div><Artwork src={concept.image} alt={`${concept.title} concept artwork`} className={styles.conceptImage} />
          </article>)}</div>
        </section>

        <section className={styles.numbers}>
          <SectionHeading number="04" title="By the numbers" id="numbers-heading" />
          <div className={styles.metricGrid}>{metrics.map(([number, label]) => <div className={styles.metric} key={label}><strong>{number}</strong><span>{label}</span></div>)}</div>
          <div className={styles.toolkit}><Label>Tools I have experience with</Label><div><section><b>Research & AI</b><ul>{['ChatGPT', 'Claude', 'Perplexity', 'Google', 'Reddit', 'Dovetail', 'Miro', 'Notion'].map((tool) => <li key={tool}>{tool}</li>)}</ul></section><section><b>Writing & Documentation</b><ul>{['G-Suite', 'Notion', 'ElevenLabs', 'Descript', 'WriterDuet', 'Celtx', 'Higgsfield'].map((tool) => <li key={tool}>{tool}</li>)}</ul></section><section><b>Content Planning & Project Management</b><ul>{['Notion', 'Asana', 'Slack'].map((tool) => <li key={tool}>{tool}</li>)}</ul></section></div></div>
        </section>

        <section className={styles.contact} id="contact">
          <SectionHeading number="05" title="Contact" id="contact-heading" />
          <div className={styles.contactBody}><h2>Let’s<br /><i>make something worth consuming.</i></h2><div><p>You’ve seen how I think, what I’ve built and what I want to make next. If there’s an interesting problem to solve, I’m interested.</p><a href={`mailto:${contact.email}`}>{contact.email} ↗</a><a href={`tel:${contact.phone.replaceAll(' ', '')}`}>{contact.phone}</a><a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></div></div>
          <div className={styles.footer}><span>Vaishnavi Desai · Stories & Strategies</span><a href="#top">Back to top ↑</a></div>
        </section>
      </main>
    </div>
  )
}
