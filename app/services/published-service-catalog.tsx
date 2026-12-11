import Image from "next/image";
import Link from "next/link";
import { serviceBriefs, type ServiceBrief } from "./published-service-data";
import "./published-service-catalog.css";

const groups: Record<string, string> = {"frontend": "Web and mobile applications", "backend": "Backend services and API engineering", "platform": "Cloud, infrastructure and delivery", "data": "Data platforms and AI", "quality": "Testing and accessibility"};
const catalog = Object.entries(serviceBriefs).filter((entry): entry is [string, ServiceBrief] => Boolean(entry[1]));
const contact = "/contact-us";

export function PublishedServiceDirectory() {
  return (
    <section className="sp-directory" id="mapped-service-catalog" data-service-catalog="programmers">
      <header className="sp-directory-heading">
        <h2>Choose a service by where it fits in delivery</h2>
        <nav aria-label="Browse service categories">
          {Object.entries(groups).map(([id, name]) => <a key={id} href={`#catalog-${id}`}>{name}</a>)}
        </nav>
      </header>
      {Object.entries(groups).map(([id, name]) => (
        <section id={`catalog-${id}`} className="sp-category" key={id} aria-labelledby={`catalog-${id}-heading`}>
          <h3 id={`catalog-${id}-heading`}>{name}</h3>
          <ul>
            {catalog.filter(([, entry]) => entry.group === id).map(([slug, entry]) => (
              <li key={slug}>
                <Link href={`/services/${slug}`} className="sp-card">
                  <span className="sp-card-photo"><Image unoptimized src={entry.photo} alt={entry.alt} width={720} height={480} /></span>
                  <span className="sp-card-copy"><strong>{entry.title}</strong><span>{entry.deliverable}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="sp-band sp-close" aria-labelledby="catalog-contact-title">
        <h2 id="catalog-contact-title">Plan your first workflow</h2>
        <p>Share the queue, the source records and who reviews exceptions.</p>
        <Link href={contact} className="sp-action">Discuss your requirements</Link>
      </section>
    </section>
  );
}

function ServiceWorkflow({ service }: { service: ServiceBrief }) {
  return (
    <>
      <nav className="sp-jumps" aria-label="Service section links">
        <a href="#mapped-workflow">Workflow</a><a href="#mapped-example">Example</a>
        <a href="#mapped-handoff">Handoff</a><a href="#mapped-faq">FAQ</a>
      </nav>
      <section id="mapped-workflow" className="sp-band" aria-labelledby="mapped-workflow-title">
        <h2 id="mapped-workflow-title">Scope and working sequence</h2>
        <p>{service.intro}</p>
        <ol>{service.workflow.map((item) => <li key={item.title}><strong>{item.title}</strong><p>{item.description}</p></li>)}</ol>
      </section>
      <section id="mapped-example" className="sp-band sp-example" aria-labelledby="mapped-example-title">
        <h2 id="mapped-example-title">A worked example</h2>
        <p>{service.example}</p>
      </section>
      <section id="mapped-handoff" className="sp-band" aria-labelledby="mapped-handoff-title">
        <h2 id="mapped-handoff-title">What comes back to your team</h2>
        <p>{service.deliverable}</p>
        <p>{service.owner}</p>
      </section>
      <ScopeExample id={service.title}/><section id="mapped-faq" className="sp-band sp-faq" aria-labelledby="mapped-faq-title">
        <h2 id="mapped-faq-title">Questions before you start</h2>
        {service.questions.map(({ question, answer }) => (
          <details key={question}><summary>{question}</summary><p>{answer}</p></details>
        ))}
      </section>
      <section className="sp-band sp-close" aria-labelledby="mapped-cta-title">
        <h2 id="mapped-cta-title">Scope the first handoff</h2>
        <p>{service.start}</p>
        <Link href={contact} className="sp-action">Discuss this service</Link>
      </section>
    </>
  );
}

export function NewPublishedService({ service }: { service: ServiceBrief }) {
  return (
    <article className="sp-service" data-service-catalog="programmers">
      <header className="sp-hero">
        <div>
          <Link href="/services#mapped-service-catalog">All services</Link>
          <h1>{service.title}</h1>
          <p>{service.deliverable}</p>
          <Link href={contact} className="sp-action">Plan your workflow</Link>
        </div>
        <figure><Image unoptimized src={service.photo} alt={service.alt} width={1000} height={700} priority /></figure>
      </header>
      <ServiceWorkflow service={service} />
    </article>
  );
}

export function MappedServiceBrief({ slug }: { slug: string }) {
  const service = serviceBriefs[slug];
  if (!service || !service.existing) return null;
  return (
    <article className="sp-service sp-existing" data-service-catalog="programmers" aria-label="Detailed service brief">
      <header className="sp-brief-heading">
        <div><h2>{service.title}</h2><p>{service.deliverable}</p></div>
      </header>
      <ServiceWorkflow service={service} />
    </article>
  );
}
import ScopeExample from "./ScopeExample";
