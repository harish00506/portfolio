// Why:    prerender.mjs had grown to 595 lines, past the 500-line limit, and the schema.org builders
//         were the largest single responsibility in it. They change for different reasons than the
//         HTML writing does (a new schema type, a richer property), so they get their own module.
// What:   The JSON-LD builders for every route type: Person, WebSite, project (SoftwareSourceCode),
//         Blog / BlogPosting, the Rekhon app, FAQ, document collections and breadcrumbs.
// Result: `new StructuredData(data)` returns an object whose methods produce the same JSON-LD the
//         prerender wrote inline before, key for key.
// Changelog:
//   2026-11-29 - Moved out of scripts/prerender.mjs unchanged (byte-identical build output).
//   2026-11-29 - Entity graph: the Person has a stable @id that every author and publisher
//                references; WebSite, BlogPosting and SoftwareSourceCode gained the properties
//                Google and AI answer engines read (inLanguage, mainEntityOfPage, codeRepository).

/**
 * Builds schema.org JSON-LD nodes from the site's data files.
 *
 * Why a class: every builder needs the same handful of inputs (site.url, the profile, the
 *     projects...), and passing them to fifteen loose functions would repeat them fifteen times.
 * Input (constructor): data - { site, profile, skills, projects, experience, education,
 *     journalMeta, rekhon, docsMeta, allDocs, designMeta, designDocs }, as exported by src/data/*.
 */
export class StructuredData {
  constructor(data) {
    Object.assign(this, data)
    const [locality, country] = this.profile.location.split(',').map((s) => s.trim())
    this.locality = locality
    this.country = country
  }

  /**
   * The Person's stable identifier. Every page that names an author points at this one node, which
   * is how a search engine or an AI answer engine learns that all of them are by the same person.
   * Output: string, e.g. "https://www.harishg.com/#person".
   */
  personId() {
    return `${this.site.url}/#person`
  }

  /** Absolute URL for a route. Input: route ('/', '/works'...). Output: string, no trailing slash. */
  abs(route) {
    return `${this.site.url}${route === '/' ? '/' : route}`
  }

  /**
   * The author reference every authored node carries: the Person's @id, plus name and url for the
   * consumers that do not resolve references.
   * Output: a Person stub.
   */
  author() {
    return { '@type': 'Person', '@id': this.personId(), name: this.profile.name, url: this.site.url }
  }

  /**
   * The site owner as a Person. `sameAs` drops placeholder profile URLs that point at a site root.
   * Output: Person node.
   */
  person() {
    const { profile, site, skills, education, experience } = this
    const sameAs = Object.values(profile.socials).filter(
      (u) => u && !u.endsWith('github.com/') && !u.endsWith('linkedin.com/'),
    )
    return {
      '@type': 'Person',
      '@id': this.personId(),
      name: profile.name,
      jobTitle: profile.title,
      description: profile.metaDescription,
      email: `mailto:${profile.email}`,
      telephone: profile.phone,
      url: site.url,
      image: `${site.url}${site.ogImage}`,
      address: { '@type': 'PostalAddress', addressLocality: this.locality, addressCountry: this.country },
      knowsAbout: skills.flatMap((g) => g.items),
      alumniOf: { '@type': 'CollegeOrUniversity', name: education.school },
      ...(experience[0] && { worksFor: { '@type': 'Organization', name: experience[0].company } }),
      ...(sameAs.length && { sameAs }),
    }
  }

  /** The site itself, published by the Person. Output: WebSite node. */
  website() {
    return {
      '@type': 'WebSite',
      '@id': `${this.site.url}/#website`,
      name: `${this.profile.name} | Portfolio`,
      url: this.site.url,
      inLanguage: 'en-IN',
      publisher: { '@id': this.personId() },
    }
  }

  /** One thing a client can ask for. Input: s - an item from services.js. Output: Service node. */
  service(s) {
    return {
      '@type': 'Service',
      name: s.title,
      description: s.text,
      url: this.abs('/services'),
      provider: { '@id': this.personId() },
    }
  }

  /** One case study. Input: p - a project from portfolio.js. Output: SoftwareSourceCode node. */
  project(p) {
    return {
      '@type': 'SoftwareSourceCode',
      ...(p.roadmap?.asOf && { dateModified: p.roadmap.asOf }),
      name: p.name,
      description: p.metaDescription ?? p.blurb,
      keywords: p.tags.join(', '),
      url: this.abs(`/works/${p.slug}`),
      ...(p.links?.github && { codeRepository: p.links.github }),
      author: this.author(),
    }
  }

  /**
   * Breadcrumbs let Google show "Home › Work › Project" in place of a bare URL.
   * Input: p - a project. Output: BreadcrumbList node.
   */
  projectBreadcrumb(p) {
    return {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: this.abs('/') },
        { '@type': 'ListItem', position: 2, name: 'Work', item: this.abs('/works') },
        { '@type': 'ListItem', position: 3, name: p.name, item: this.abs(`/works/${p.slug}`) },
      ],
    }
  }

  /** Every project, in listing order. Output: ItemList node. */
  projectList() {
    return {
      '@type': 'ItemList',
      name: `Projects by ${this.profile.name}`,
      itemListElement: this.projects.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: this.abs(`/works/${p.slug}`),
        item: this.project(p),
      })),
    }
  }

  /**
   * The journal index. A journal entry is a BlogPosting; this is the Blog that holds them.
   * Output: Blog node (the caller adds `blogPost`).
   */
  blog() {
    return {
      '@type': 'Blog',
      name: `${this.journalMeta.title} — ${this.profile.name}`,
      url: this.abs('/journal'),
      author: this.author(),
    }
  }

  /**
   * One journal entry. `datePublished` is the entry's own date (the day the decision landed), the
   * only date a reader can check against the repository.
   * Input: e - a published journal entry. Output: BlogPosting node.
   */
  entry(e) {
    return {
      '@type': 'BlogPosting',
      dateModified: e.date,
      headline: e.title,
      description: e.metaDescription ?? e.summary,
      datePublished: e.date,
      url: this.abs(`/journal/${e.slug}`),
      mainEntityOfPage: this.abs(`/journal/${e.slug}`),
      inLanguage: 'en-IN',
      author: this.author(),
      publisher: { '@id': this.personId() },
      ...(e.tags?.length && { keywords: e.tags.join(', ') }),
      isPartOf: { '@type': 'Blog', name: this.journalMeta.title, url: this.abs('/journal') },
      ...(e.source?.href && { citation: e.source.href }),
    }
  }

  /** Input: e - a journal entry. Output: BreadcrumbList node Home › Journal › entry. */
  entryBreadcrumb(e) {
    return {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: this.abs('/') },
        { '@type': 'ListItem', position: 2, name: this.journalMeta.title, item: this.abs('/journal') },
        { '@type': 'ListItem', position: 3, name: e.title, item: this.abs(`/journal/${e.slug}`) },
      ],
    }
  }

  /**
   * /rekhon describes the app itself, so it gets MobileApplication rather than SoftwareSourceCode
   * (which the case study about building it carries). `offers` at price 0 is the honest statement
   * for an app whose source is public and which is not sold; `installUrl` is deliberately absent,
   * because it is not published to any store.
   * Output: MobileApplication node.
   */
  app() {
    const { rekhon } = this
    return {
      '@type': 'MobileApplication',
      name: rekhon.name,
      alternateName: 'Rekhon personal finance',
      description: rekhon.metaDescription,
      applicationCategory: 'FinanceApplication',
      applicationSubCategory: 'Personal finance',
      operatingSystem: 'Android',
      softwareVersion: '0.13.9',
      url: this.abs('/rekhon'),
      codeRepository: rekhon.repo,
      programmingLanguage: 'Kotlin',
      license: 'https://www.gnu.org/licenses/agpl-3.0.html',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
      author: this.author(),
      featureList: rekhon.facts.map((f) => `${f.label}: ${f.value}`),
      dateModified: rekhon.updated,
    }
  }

  /**
   * FAQPage from the same data the page renders, so the markup can never claim an answer the page
   * does not show: Google treats that as a violation, and it would be a lie besides.
   * Output: FAQPage node.
   */
  faq() {
    return {
      '@type': 'FAQPage',
      mainEntity: this.rekhon.faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    }
  }

  /** Output: BreadcrumbList node Home › Rekhon. */
  rekhonBreadcrumb() {
    return {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: this.abs('/') },
        { '@type': 'ListItem', position: 2, name: this.rekhon.name, item: this.abs('/rekhon') },
      ],
    }
  }

  /**
   * A page that hands over PDFs is a CollectionPage whose parts are DigitalDocuments. `contentUrl`
   * is the file the page serves, which makes the markup checkable: a crawler can fetch every one.
   * Input: meta - docsMeta or designMeta; docs - their documents; route - the page's route.
   * Output: CollectionPage node.
   */
  collection(meta, docs, route) {
    return {
      '@type': 'CollectionPage',
      name: meta.h1,
      description: meta.metaDescription,
      url: this.abs(route),
      author: this.author(),
      about: { '@type': 'MobileApplication', name: this.rekhon.name, url: this.abs('/rekhon') },
      hasPart: docs.map((d) => ({
        '@type': 'DigitalDocument',
        name: d.title,
        description: d.what,
        url: this.abs(route),
        contentUrl: `${this.site.url}${d.href}`,
        encodingFormat: 'application/pdf',
        author: this.author(),
      })),
    }
  }

  /** Output: CollectionPage node for /rekhon/docs. */
  docsCollection() {
    return this.collection(this.docsMeta, this.allDocs, '/rekhon/docs')
  }

  /** Output: CollectionPage node for /rekhon/design. */
  designCollection() {
    return this.collection(this.designMeta, this.designDocs, '/rekhon/design')
  }

  /**
   * Input: name - the last crumb's label; route - its route. Output: BreadcrumbList node
   * Home › Rekhon › name.
   */
  rekhonChildBreadcrumb(name, route) {
    return {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: this.abs('/') },
        { '@type': 'ListItem', position: 2, name: this.rekhon.name, item: this.abs('/rekhon') },
        { '@type': 'ListItem', position: 3, name, item: this.abs(route) },
      ],
    }
  }
}
