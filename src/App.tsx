import {
  useState,
  useEffect,
  useRef,
  lazy,
  Suspense,
  Component,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Menu,
  X,
  ChevronDown,
  Check,
  Plus,
  MapPin,
  Pause,
  Play,
} from "lucide-react";
import {
  siReact,
  siPython,
  siTypescript,
  siGooglecloud,
  siPostgresql,
  siDocker,
  siSupabase,
  siStripe,
} from "simple-icons";
import { gsap } from "gsap";
import { services, projects, plans, insights, faq } from "./content";
import Contact from "./Contact";
const Sculpture = lazy(() => import("./Sculpture"));
const nav = ["Services", "Our work", "Pricing", "Insights", "About"];
const anchor = (s: string) => "#" + s.toLowerCase().replace(" ", "-");
type Detail = {
  title: string;
  category: string;
  text: string;
  url?: string;
  label?: string;
};

class Fallback extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <img className="still" src="/fibre.webp" alt="" />
    ) : (
      this.props.children
    );
  }
}
function Art() {
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const [show, setShow] = useState(true);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const check = () =>
      setReady(
        !mq.matches && !!document.createElement("canvas").getContext("webgl2"),
      );
    check();
    mq.addEventListener("change", check);
    const io = new IntersectionObserver(([e]) => setShow(e.isIntersecting));
    io.observe(ref.current!);
    return () => {
      mq.removeEventListener("change", check);
      io.disconnect();
    };
  }, []);
  const still = <img src="/fibre.webp" alt="" className="still" />;
  return (
    <div className="art" ref={ref}>
      {ready ? (
        <Fallback>
          <Suspense fallback={still}>
            <Sculpture active={show && !paused} />
          </Suspense>
        </Fallback>
      ) : (
        still
      )}
      {ready && (
        <button
          className="motion"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Resume animation" : "Pause animation"}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      )}
    </div>
  );
}
function Brand() {
  return (
    <a className="brand" href="#home">
      <img src="/endyr.svg" alt="" />
      Endyr Tech
    </a>
  );
}
function Header({ open }: { open: (d: Detail) => void }) {
  const [mobile, setMobile] = useState(false);
  const [menu, setMenu] = useState(false);
  const close = () => {
    setMenu(false);
    setMobile(false);
  };
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") close();
    }
    function away(e: Event) {
      if (
        !e
          .composedPath()
          .some((el) => el instanceof HTMLElement && el.tagName === "HEADER")
      )
        close();
    }
    document.addEventListener("keydown", key);
    document.addEventListener("click", away);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("click", away);
    };
  }, []);
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <div className="wrap flex items-center justify-between">
        <div onClick={close}>
          <Brand />
        </div>
        <nav className={mobile ? "shown" : ""}>
          <div className="relative">
            <button aria-expanded={menu} onClick={() => setMenu(!menu)}>
              Services <ChevronDown size={15} />
            </button>
            {menu && (
              <div className="drop">
                {services.map(({ name, icon: Icon, detail, price }) => (
                  <button
                    key={name}
                    onClick={() => {
                      close();
                      open({
                        title: name,
                        category: "From " + price,
                        text: detail,
                      });
                    }}
                  >
                    <Icon size={18} />
                    {name}
                  </button>
                ))}
                <a href="#services" onClick={close}>
                  All services <ArrowRight size={16} />
                </a>
              </div>
            )}
          </div>
          {nav.slice(1).map((n) => (
            <a key={n} onClick={close} href={anchor(n)}>
              {n}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a href="#contact" onClick={close} className="btn small">
            Start a project <ArrowUpRight />
          </a>
          <button
            className="hamburger"
            aria-expanded={mobile}
            aria-label="Navigation"
            onClick={() => setMobile(!mobile)}
          >
            {mobile ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
function Stack() {
  const brands = [
    siReact,
    siPython,
    siTypescript,
    siGooglecloud,
    siPostgresql,
    siStripe,
    siDocker,
    siSupabase,
  ];
  return (
    <div className="stack">
      <div className="wrap">
        <div className="legend">Technologies we work with</div>
        <div className="track">
          {[0, 1].map((n) => (
            <div key={n} aria-hidden={!!n}>
              {brands.map((b) => (
                <span key={b.slug}>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d={b.path} />
                  </svg>
                  {b.title}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
function DetailModal({
  data,
  close,
  quote,
}: {
  data: Detail;
  close: () => void;
  quote: (name: string) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-label={data.title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <article>
        <button
          className="absolute top-6 right-6"
          aria-label="Close"
          onClick={close}
        >
          <X />
        </button>
        <span className="kicker">{data.category}</span>
        <h2>{data.title}</h2>
        <p>{data.text}</p>
        {data.url ? (
          <a className="btn" target="_blank" rel="noreferrer" href={data.url}>
            {data.label} <ArrowUpRight />
          </a>
        ) : data.category.startsWith("From") ? (
          <a
            href="#contact"
            className="btn"
            onClick={() => {
              close();
              quote(data.title);
            }}
          >
            Discuss this service <ArrowRight />
          </a>
        ) : null}
      </article>
    </dialog>
  );
}
export default function App() {
  const [detail, open] = useState<Detail | null>(null);
  const [topic, quote] = useState("");
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((items) =>
      items.forEach((e) => {
        if (e.isIntersecting) {
          gsap.from(e.target.querySelectorAll(".reveal"), {
            y: 22,
            opacity: 0,
            duration: 0.65,
            ease: "power2.out",
            stagger: 0.075,
            clearProps: "all",
          });
          io.unobserve(e.target);
        }
      }),
    );
    document
      .querySelectorAll("section:has(.reveal)")
      .forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return (
    <>
      <a className="skip" href="#services">
        Skip to services
      </a>
      <Header open={open} />
      <main>
        <section id="home">
          <div className="wrap hero">
            <Art />
            <div className="copy">
              <div className="eyebrow">
                <i /> London, UK <b /> Technology consultancy
              </div>
              <h1>
                Engineering the
                <br />
                future of{" "}
                <em>
                  your
                  <br />
                  business.
                </em>
              </h1>
              <p>
                We build websites, integrate AI and turn business data into
                better decisions. Based in London, working across the UK.
              </p>
              <div className="actions">
                <a href="#contact" className="btn">
                  Discuss your project <ArrowUpRight />
                </a>
                <a href="#our-work" className="btn ghost">
                  View our work <ArrowRight />
                </a>
              </div>
            </div>
            <a className="scroll" href="#services">
              <span>
                <ArrowDown size={16} />
              </span>
              Scroll to explore
            </a>
          </div>
        </section>
        <Stack />
        <section id="services" className="light">
          <div className="wrap space">
            <span className="kicker">Our services</span>
            <h2>What we can build for you</h2>
            <div className="cards">
              {services.map(({ name, icon: Icon, price, summary, detail }) => (
                <button
                  key={name}
                  className="service reveal"
                  onClick={() =>
                    open({
                      title: name,
                      category: "From " + price,
                      text: detail,
                    })
                  }
                >
                  <Icon size={34} strokeWidth={1.6} />
                  <h3>{name}</h3>
                  <p>{summary}</p>
                  <div className="row">
                    From {price}
                    <ArrowUpRight />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
        <section id="our-work" className="wrap space">
          <span className="kicker">Our work</span>
          <h2>Selected client projects</h2>
          <div className="cards">
            {projects.map((p) => (
              <button
                key={p.name}
                className="project reveal"
                onClick={() =>
                  open({
                    title: p.name,
                    category: p.sector,
                    text: p.detail,
                    url: p.url,
                    label: "Visit website",
                  })
                }
              >
                <div>
                  <img
                    loading="lazy"
                    src={"/project-" + p.image + ".webp"}
                    alt={p.name + " website preview"}
                  />
                </div>
                <div className="row">
                  <h3>{p.name}</h3>
                  <ArrowUpRight />
                </div>
                <p>{p.summary}</p>
              </button>
            ))}
          </div>
        </section>
        <section id="pricing" className="light">
          <div className="wrap space">
            <span className="kicker">Pricing</span>
            <h2>Website packages</h2>
            <div className="cards">
              {plans.map(([name, price, tag, ...features]) => (
                <div className="plan reveal" key={name}>
                  <h3>{name}</h3>
                  <p>{tag}</p>
                  <div className="price">
                    From <strong>{price}</strong>
                  </div>
                  <ul>
                    {features.map((f) => (
                      <li key={f}>
                        <Check size={18} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className="btn"
                    onClick={() => quote(name + " website")}
                  >
                    Enquire about {name} <ArrowUpRight />
                  </a>
                </div>
              ))}
            </div>
            <p className="fine">
              * Google Business Profile is free for eligible businesses. Setup
              assistance is included. Domain, paid hosting and third-party fees
              are separate.
            </p>
            <div className="extras">
              {[
                ["Ongoing support", "£50/month"],
                ["Technical consultancy", "£60/hour"],
              ].map(([n, price]) => (
                <a
                  key={n}
                  onClick={() => quote(n)}
                  href="#contact"
                  className="row"
                >
                  {n}
                  <span>From {price}</span>
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          </div>
        </section>
        <section id="insights" className="wrap space">
          <span className="kicker">Insights</span>
          <h2>Independent research</h2>
          {insights.map(([name, title, repo, text]) => (
            <button
              key={name}
              className="row research reveal"
              onClick={() =>
                open({
                  title,
                  category: name,
                  text,
                  url: "https://github.com/Ghobi-A/" + repo,
                  label: "Explore on GitHub",
                })
              }
            >
              <span>{name}</span>
              <h3>{title}</h3>
              <ArrowUpRight />
            </button>
          ))}
        </section>
        <section className="light" id="about">
          <div className="wrap space">
            <div className="split">
              <div>
                <span className="kicker">About Endyr Tech</span>
                <h2>
                  Work directly with
                  <br />
                  your engineer.
                </h2>
              </div>
              <div>
                <p>
                  Endyr Tech is a London consultancy led by Ghobikan Aravindan,
                  an engineer with an MSc in Data Science and a background in
                  operational risk and marketing analytics.
                </p>
                <p>
                  From the first conversation to the final handover, you work
                  with the person building your system. We agree a written
                  scope, price and support period before development starts.
                </p>
                <a
                  className="textlink"
                  target="_blank"
                  rel="noreferrer"
                  href="https://ghobi-a.github.io/Portfolio/"
                >
                  View founder portfolio <ArrowUpRight />
                </a>
              </div>
            </div>
            <div className="steps">
              {[
                [
                  "Discover",
                  "Walk us through your business and the problem you want to solve.",
                ],
                [
                  "Scope",
                  "Agree on priorities, milestones, costs and acceptance tests.",
                ],
                [
                  "Build",
                  "Review working versions and give feedback as we develop.",
                ],
                [
                  "Launch",
                  "Test the release, take ownership and choose ongoing support if needed.",
                ],
              ].map(([t, d], i) => (
                <div className="reveal" key={t}>
                  <span>0{i + 1}</span>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section id="faq" className="wrap space split">
          <div>
            <span className="kicker">FAQ</span>
            <h2>Common questions</h2>
          </div>
          <div>
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary className="row">
                  {q}
                  <Plus />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <Contact topic={topic} quote={quote} privacy={() => open(privacy)} />
      </main>
      <footer className="wrap">
        <div className="row">
          <Brand />
          <div className="flex flex-wrap gap-6">
            {[...nav, "FAQ", "Contact"].map((n) => (
              <a key={n} href={anchor(n)}>
                {n}
              </a>
            ))}
          </div>
          <a href="#home" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
        <div className="row">
          <span>© 2026 Endyr Tech</span>
          <button onClick={() => open(privacy)}>Privacy</button>
          <button
            onClick={() =>
              open({
                title: "Website terms",
                category: "Endyr Tech",
                text: "Prices are starting estimates in GBP. Our written proposal sets the final scope, timeline and payment terms. An enquiry does not create a contract. External sites have their own terms and privacy practices. Project names and trademarks belong to their respective owners.",
              })
            }
          >
            Terms
          </button>
          <span className="flex gap-2 items-center">
            <MapPin size={16} />
            London, UK
          </span>
        </div>
      </footer>
      {detail && (
        <DetailModal data={detail} close={() => open(null)} quote={quote} />
      )}
    </>
  );
}
const privacy = {
  title: "Privacy notice",
  category: "Endyr Tech",
  text: "Ghobikan Aravindan handles enquiries for Endyr Tech. We use your contact details and brief to respond and prepare a quote at your request. In draft mode your information stays in this browser until you share it. When direct submission is enabled, Cloudflare Turnstile checks for spam, Vercel processes the request and Resend delivers it by email. We keep enquiries only as needed for follow-up or record keeping. Please leave sensitive information out. For access, correction or deletion, contact the founder through the portfolio below. You may also complain to the UK ICO.",
  url: "https://ghobi-a.github.io/Portfolio/#contact",
  label: "Contact the founder",
};
