import {
  useState,
  useRef,
  useEffect,
  createContext,
  useContext,
  type ReactNode,
} from "react";
import { createRoot } from "react-dom/client";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import "@fontsource-variable/fraunces/wght.css";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/dm-sans";
import {
  ArrowRight,
  ArrowUpRight,
  Search,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
  Plus,
  Minus,
  Star,
  Truck,
  Undo2,
  Headphones,
  Check,
  ArrowLeft,
} from "lucide-react";
import {
  base,
  asset,
  offline,
  slug,
  products,
  featured,
  colors,
  euro,
  type Product,
} from "./data";
import pages from "./pages.json";
import "./style.css";
const route = (
  offline
    ? location.hash.slice(2).split("#")[0]
    : location.pathname.slice(base.length)
).replace(/\/+$/, "");
if (offline) {
  window.addEventListener("hashchange", () => location.reload());
  window.addEventListener("load", () => {
    const hash = location.hash.slice(2).split("#")[1];
    if (hash) document.getElementById(hash)?.scrollIntoView();
  });
}
const product = products.find((p) => p.slug === route);
const category = products.find((p) => p.path === route);
const page = Object.hasOwn(pages, route)
  ? pages[route as keyof typeof pages]
  : undefined;
const support = Object.entries(pages);
const help = [
  [
    "¿Cómo puedo localizar un producto?",
    "Abre la lupa y escribe el nombre del artículo o de su categoría. También puedes explorar todo el catálogo.",
  ],
  [
    "¿Qué formas de pago hay?",
    "En la cesta puedes elegir entre contra reembolso, Bizum y tarjeta.",
  ],
  [
    "¿Cómo consulto mi envío?",
    "Contacta con atención al cliente con tu referencia de pedido para consultar su estado.",
  ],
  [
    "¿Puedo devolver mi compra?",
    "Por regla general, tienes 14 días naturales desde la recepción para comunicar tu desistimiento. Consulta las excepciones y el procedimiento en Devoluciones.",
  ],
];
type Line = { i: number; v: number; c: number; q: number };
type Panel = "Buscar" | "Cesta" | "Menú" | "";
const key = (a: Line) => [a.i, a.v, a.c].join("/");
const Shop = createContext<{
  open: (p: Panel) => void;
  add: (p: Product, v?: number, c?: number) => void;
  count: number;
}>(null!);
const link = (p: Product) => base + p.slug;
const Logo = () => (
  <a className="logo" href={base} aria-label="DailyShop, inicio">
    dailyshop<span>.</span>
  </a>
);
function Header() {
  const { open, count } = useContext(Shop);
  const [mega, set] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <div className="wrap top">
        <button
          className="mobile"
          aria-label="Menú"
          onClick={() => open("Menú")}
        >
          <Menu />
        </button>
        <Logo />
        <nav>
          <a className={!route ? "active" : ""} href={base}>
            Inicio
          </a>
          <a
            className={route === "catalogo" ? "active" : ""}
            href={base + "catalogo"}
          >
            Catálogo
          </a>
          <div
            className="mega"
            onMouseEnter={() => set(true)}
            onMouseLeave={() => set(false)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) set(false);
            }}
          >
            <button
              aria-expanded={mega}
              className={category ? "active" : ""}
              onClick={() => set(true)}
            >
              Categorías <ChevronDown size={15} />
            </button>
            {mega && (
              <div className="dropdown">
                <div className="wrap">
                  {products.map((p) => (
                    <a href={base + p.path} key={p.i}>
                      {p.cat}
                      <ArrowUpRight size={16} />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
          <a
            href={base + "atencion-al-cliente"}
            className={route === "atencion-al-cliente" ? "active" : ""}
          >
            Ayuda
          </a>
        </nav>
        <div className="actions">
          <button aria-label="Buscar" onClick={() => open("Buscar")}>
            <Search />
          </button>
          <button
            aria-label={"Cesta, " + count + " artículos"}
            onClick={() => open("Cesta")}
          >
            <ShoppingBag />
            <span>{count}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot">
          <div>
            <Logo />
            <p>Lo útil de cada día.</p>
          </div>
          <div>
            <b>Explora</b>
            <a href={base + "catalogo"}>Catálogo</a>
            <a href={base + "#categorias"}>Categorías</a>
            <a href={base + "#opiniones"}>Opiniones</a>
            <a href={base + "#preguntas"}>Preguntas frecuentes</a>
          </div>
          {["Ayuda", "Información legal"].map((n, i) => (
            <div key={n}>
              <b>{n}</b>
              {support.slice(i * 4, 4 + i * 4).map(([s, [t]]) => (
                <a key={s} href={base + s}>
                  {t}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="bottom">
          © 2026 DailyShop <span>España · EUR</span>
        </div>
      </div>
    </footer>
  );
}
function Price({ p, v = 0 }: { p: Product; v?: number }) {
  const val = p.prices[v];
  return (
    <div className="price">
      <b>{euro(val)}</b>
      {v === 0 && p.before > val && (
        <>
          <s>{euro(p.before)}</s>
          <span>−{Math.round(100 * (1 - val / p.before))}%</span>
        </>
      )}
    </div>
  );
}
function Cards({ items }: { items: Product[] }) {
  const { add } = useContext(Shop);
  return (
    <div className="cards">
      {items.map((p) => (
        <article key={p.i}>
          <a href={link(p)}>
            <div className="picture">
              <img loading="lazy" src={p.photo()} alt={p.title} />
              <img loading="lazy" src={p.photo(1)} alt="" />
            </div>
            <h3>{p.name}</h3>
            <p>{p.title}</p>
            <Price p={p} />
          </a>
          <button
            className="quick"
            aria-label={"Añadir " + p.name + " a la cesta"}
            onClick={() => add(p)}
          >
            <ShoppingBag size={19} />
          </button>
        </article>
      ))}
    </div>
  );
}
function Rating({ n }: { n: number }) {
  return (
    <span className="stars" aria-label={n + " de 5"}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          size={15}
          key={i}
          fill={i < Math.round(n) ? "currentColor" : "none"}
        />
      ))}
    </span>
  );
}
function Reviews({ p }: { p?: Product }) {
  return (
    <section id="opiniones" className="wrap section">
      <h2>
        Opiniones de <em>clientes</em>
      </h2>
      <div className="quotes">
        {(p ? [p, p, p] : featured.slice(0, 3)).map((a, i) => {
          const r = a.reviews[i];
          return (
            <figure key={i}>
              <Rating n={r.stars} />
              <blockquote>«{r.text}»</blockquote>
              <figcaption>
                <a className="under" href={link(a)}>
                  {a.name}
                  <ArrowUpRight size={15} />
                </a>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
function Faq({ p }: { p?: Product }) {
  return (
    <section className="wrap faq section" id="preguntas">
      <h2>
        Preguntas
        <br />
        <em>frecuentes</em>
      </h2>
      <div>
        {(p ? [p.story.slice(7), ...help.slice(1)] : help).map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={20} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
function Trust() {
  return (
    <div className="trust wrap">
      {[Truck, Undo2, Headphones].map((Icon, i) => (
        <a
          href={base + ["envios", "devoluciones", "atencion-al-cliente"][i]}
          key={i}
        >
          <Icon />
          <div>
            <b>
              {
                [
                  "Envío a domicilio",
                  "14 días para decidir",
                  "Atención al cliente",
                ][i]
              }
            </b>
            <p>
              {
                [
                  "Consulta las condiciones",
                  "Consulta las excepciones",
                  "Estamos para ayudarte",
                ][i]
              }
            </p>
          </div>
        </a>
      ))}
    </div>
  );
}
function Categories() {
  const [item, show] = useState(products[0]);
  return (
    <section className="index section" id="categorias">
      <div className="wrap halves">
        <img loading="lazy" src={item.photo(2)} alt={item.title} />
        <div>
          <h2>
            Por <em>categoría</em>
          </h2>
          {products.map((p) => (
            <a
              key={p.i}
              href={base + p.path}
              onMouseEnter={() => show(p)}
              onFocus={() => show(p)}
            >
              <small>0{p.i + 1}</small>
              {p.cat}
              <ArrowUpRight />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
function Home() {
  const [more, set] = useState(false);
  return (
    <>
      <section className="hero">
        <div>
          <h1>
            Lo útil de
            <br />
            <em>cada día.</em>
          </h1>
          <p>
            Descubre una selección de productos prácticos para tu casa y tus
            rutinas.
          </p>
          <a className="btn" href={base + "catalogo"}>
            Explorar catálogo <ArrowRight size={20} />
          </a>
        </div>
        <img
          fetchPriority="high"
          src={asset("hero.webp")}
          alt="Salón con sofá claro y manta terracota"
        />
      </section>
      <div className="marquee" aria-hidden="true">
        {[0, 1].map((i) => (
          <div key={i}>
            {products.map((p) => (
              <span key={p.i}>{p.cat}</span>
            ))}
          </div>
        ))}
      </div>
      <section className="wrap section">
        <div className="heading">
          <h2>
            Los <em>destacados</em>
          </h2>
          <a className="under" href={base + "catalogo"}>
            Ver todo <ArrowUpRight size={17} />
          </a>
        </div>
        <Cards items={featured.slice(0, more ? undefined : 4)} />
        <button className="more under" onClick={() => set(!more)}>
          {more ? "Mostrar menos" : "Mostrar más"}{" "}
          {more ? <Minus size={16} /> : <Plus size={16} />}
        </button>
      </section>
      <Categories />
      <Trust />
      <Reviews />
      <Faq />
    </>
  );
}
function SearchBox() {
  const [q, set] = useState("");
  const found = products.filter((p) =>
    slug([p.name, p.title, p.cat].join(" ")).includes(slug(q.trim())),
  );
  return (
    <div className="search">
      <label>
        <Search size={20} />
        <input
          type="search"
          autoFocus
          aria-label="Buscar productos"
          value={q}
          placeholder="Busca un producto o categoría"
          onChange={(e) => set(e.target.value)}
        />
      </label>
      <p role="status">
        {q
          ? found.length
            ? found.length + " resultados"
            : "No hay coincidencias. Prueba con otra palabra."
          : "Explora la selección"}
      </p>
      {found.map((p) => (
        <a className="row" href={link(p)} key={p.i}>
          <img loading="lazy" src={p.photo()} alt="" />
          <div>
            <b>{p.name}</b>
            <p>{p.title}</p>
          </div>
          <ArrowUpRight size={18} />
        </a>
      ))}
    </div>
  );
}
function Detail({ p }: { p: Product }) {
  const [v, set] = useState(0),
    [c, color] = useState(0),
    [photo, select] = useState(0);
  const strip = useRef<HTMLDivElement>(null),
    { add } = useContext(Shop);
  const show = (i: number) => {
    const el = strip.current!;
    el.scrollTo({
      left: i * el.clientWidth,
      behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
        ? "instant"
        : "smooth",
    });
  };
  const label: "Talla" | "Diseño" | "Medida" | "Tamaño" | "Elige tu opción" =
    p.optionLabel;
  return (
    <>
      <div className="wrap">
        <a className="crumb" href={base + p.path}>
          <ArrowLeft size={17} />
          {p.cat}
        </a>
        <section className="halves detail">
          <div>
            <div
              className="strip"
              ref={strip}
              onScroll={(e) =>
                select(
                  Math.round(
                    e.currentTarget.scrollLeft / e.currentTarget.clientWidth,
                  ),
                )
              }
            >
              {[0, 1, 2].map((i) => (
                <img
                  key={i}
                  src={p.photo(i)}
                  alt={p.title + " · vista " + (i + 1)}
                />
              ))}
            </div>
            <div className="thumbs">
              {[0, 1, 2].map((i) => (
                <button
                  key={i}
                  aria-label={"Ver imagen " + (i + 1)}
                  aria-pressed={i === photo}
                  onClick={() => show(i)}
                >
                  <img src={p.photo(i)} alt="" />
                </button>
              ))}
            </div>
          </div>
          <div className="buy">
            <h1>{p.name}</h1>
            <p>{p.title}</p>
            <a href={offline ? base + p.slug + "#opiniones" : "#opiniones"}>
              <Rating n={Number(p.rating)} /> {p.rating.replace(".", ",")} ·{" "}
              {p.count} opiniones
            </a>
            <Price p={p} v={v} />
            {!p.i && (
              <fieldset>
                <legend>Color · {colors[c]}</legend>
                {colors.map((n, i) => (
                  <button
                    key={n}
                    aria-label={n}
                    aria-pressed={i === c}
                    className="color"
                    style={{ background: ["#decbaa", "#b2b4b5", "#775743"][i] }}
                    onClick={() => color(i)}
                  />
                ))}
              </fieldset>
            )}
            <fieldset>
              <legend>{label}</legend>
              {p.opts.map((o, i) => (
                <button
                  className="pill"
                  key={o}
                  aria-pressed={i === v}
                  onClick={() => set(i)}
                >
                  {o}
                </button>
              ))}
            </fieldset>
            <button className="btn" onClick={() => add(p, v, c)}>
              Añadir a la cesta <ShoppingBag size={19} />
            </button>
            <a className="paylink" href={base + "envios"}>
              Consultar condiciones de envío <ArrowUpRight size={16} />
            </a>
            <ul>
              {[p.story[0], p.story[2], p.story[4]].map((t) => (
                <li key={t}>
                  <Check size={17} />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </section>
        {[0, 1, 2].map((i) => (
          <section className="halves story" key={i}>
            <img loading="lazy" alt={p.title} src={p.photo((i + 1) % 3)} />
            <div>
              <h2>{p.story[i * 2]}</h2>
              <p>{p.story[i * 2 + 1]}</p>
            </div>
          </section>
        ))}
        <div className="halves info section">
          <div>
            <h2>
              Paso a <em>paso</em>
            </h2>
            <ol>
              {p.story[6].split("|").map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ol>
          </div>
          <table>
            <caption>Ficha técnica</caption>
            <tbody>
              {[
                ["Producto", p.title],
                ["Categoría", p.cat],
                [label, p.opts[v]],
                ...(!p.i ? [["Color", colors[c]]] : []),
                ["Precio", euro(p.prices[v])],
              ].map(([a, b]) => (
                <tr key={a}>
                  <th>{a}</th>
                  <td>{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <Reviews p={p} />
      <Faq p={p} />
      <section className="wrap section">
        <h2>
          También te puede <em>gustar</em>
        </h2>
        <Cards items={featured.filter((a) => a !== p).slice(0, 4)} />
      </section>
    </>
  );
}
function Drawer({
  title,
  close,
  children,
}: {
  title: Panel;
  close: () => void;
  children: ReactNode;
}) {
  const el = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = el.current!;
    d.showModal();
    return () => d.close();
  }, []);
  return (
    <dialog
      ref={el}
      data-lenis-prevent=""
      aria-label={title}
      onCancel={close}
      onClick={(e) => {
        if (e.target === el.current) close();
      }}
    >
      <div className="drawer">
        <div className="head">
          <h2>{title}</h2>
          <button aria-label="Cerrar" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
function MenuLinks() {
  return (
    <div className="scroll links">
      <a href={base}>Inicio</a>
      <a href={base + "catalogo"}>Catálogo</a>
      {products.map((p) => (
        <a href={base + p.path} key={p.i}>
          {p.cat}
          <ArrowUpRight size={18} />
        </a>
      ))}
      <a href={base + "atencion-al-cliente"}>Ayuda</a>
    </div>
  );
}
function Basket({
  lines,
  change,
}: {
  lines: Line[];
  change: (l: Line, n: number) => void;
}) {
  const [pay, set] = useState(0),
    [confirmed, confirm] = useState(false),
    [copy, notice] = useState("");
  const { add } = useContext(Shop);
  const total = lines.reduce((n, l) => n + products[l.i].prices[l.v] * l.q, 0);
  const methods = ["Contra reembolso", "Bizum", "Tarjeta"];
  const rec = featured
    .filter((p) => !lines.some((l) => l.i === p.i))
    .slice(0, 2);
  if (!lines.length)
    return (
      <div className="empty">
        <h3>Tu cesta está vacía.</h3>
        <a className="btn" href={base + "catalogo"}>
          Explorar catálogo <ArrowRight />
        </a>
      </div>
    );
  if (confirmed) {
    const descriptions = lines.map((l) => {
      const p = products[l.i];
      return [
        l.q + " × " + p.name,
        !p.i ? colors[l.c] : "",
        p.opts[l.v],
        euro(l.q * p.prices[l.v]),
      ]
        .filter(Boolean)
        .join(" · ");
    });
    const text = [
      ...descriptions,
      "Total de artículos: " + euro(total),
      "Forma de pago: " + methods[pay],
    ].join("\n");
    async function copySummary() {
      try {
        await navigator.clipboard.writeText(text);
        notice("Resumen copiado");
      } catch {
        notice("Selecciona el texto del resumen para copiarlo.");
      }
    }
    return (
      <>
        <div className="scroll review">
          <h3>Resumen del pedido</h3>
          {descriptions.map((d) => (
            <p key={d}>{d}</p>
          ))}
          <p>Forma de pago · {methods[pay]}</p>
          <b>Total de artículos · {euro(total)}</b>
          <p>El pedido sigue sin confirmar. No se ha efectuado ningún cargo.</p>
        </div>
        <div className="totals">
          <button className="btn" onClick={copySummary}>
            Copiar resumen <Check size={18} />
          </button>
          <p role="status">{copy}</p>
          <button
            className="under"
            onClick={() => {
              confirm(false);
              notice("");
            }}
          >
            Volver a la cesta
          </button>
        </div>
      </>
    );
  }
  return (
    <>
      <div className="scroll">
        {lines.map((l) => {
          const p = products[l.i];
          return (
            <div className="row" key={key(l)}>
              <a href={link(p)}>
                <img src={p.photo()} alt={p.name} />
              </a>
              <div>
                <a href={link(p)}>
                  <b>{p.name}</b>
                </a>
                <p>
                  {!p.i && colors[l.c] + " · "}
                  {p.opts[l.v]}
                </p>
                <div className="qty">
                  <button
                    aria-label={"Reducir " + p.name}
                    onClick={() => change(l, -1)}
                  >
                    <Minus size={15} />
                  </button>
                  {l.q}
                  <button
                    aria-label={"Aumentar " + p.name}
                    onClick={() => change(l, 1)}
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>
              <div>
                <b>{euro(l.q * p.prices[l.v])}</b>
                <button className="under" onClick={() => change(l, -l.q)}>
                  Quitar
                </button>
              </div>
            </div>
          );
        })}
        {rec.length > 0 && <h3>Completa tu cesta</h3>}
        {rec.map((p) => (
          <div key={p.i} className="row">
            <img src={p.photo()} alt="" />
            <a href={link(p)}>
              {p.name}
              <p>{euro(p.prices[0])}</p>
            </a>
            <button aria-label={"Añadir " + p.name} onClick={() => add(p)}>
              <Plus />
            </button>
          </div>
        ))}
      </div>
      <div className="totals">
        <div>
          Subtotal <b>{euro(total)}</b>
        </div>
        <fieldset>
          <legend>Forma de pago</legend>
          <div className="methods">
            {methods.map((m, i) => (
              <button
                key={m}
                aria-pressed={i === pay}
                onClick={() => {
                  set(i);
                  confirm(false);
                }}
              >
                {m}
              </button>
            ))}
          </div>
        </fieldset>
        <button className="btn" onClick={() => confirm(true)}>
          Revisar pedido <ArrowRight size={19} />
        </button>
      </div>
    </>
  );
}
function Content() {
  if (!route) return <Home />;
  if (product) return <Detail p={product} />;
  if (page)
    return (
      <section className="wrap legal section">
        <a className="crumb" href={base}>
          <ArrowLeft size={17} /> Inicio
        </a>
        <h1>{page[0]}</h1>
        <p>{page[1]}</p>
        {page[3] && <p>{page[3]}</p>}
        <a
          className="under"
          href={"https://dailyshop-es.com/" + page[2] + "/"}
          target="_blank"
          rel="noreferrer"
        >
          {route === "atencion-al-cliente"
            ? "Contactar con DailyShop"
            : "Consultar la página de la tienda"}
          <ArrowUpRight size={18} />
        </a>
      </section>
    );
  if (category || route === "catalogo")
    return (
      <section className="wrap section collection">
        <h1>{category?.cat || "Catálogo"}</h1>
        <div className="filters">
          <a href={base + "catalogo"} className={!category ? "active" : ""}>
            Todo
          </a>
          {products.map((p) => (
            <a
              href={base + p.path}
              className={category === p ? "active" : ""}
              key={p.i}
            >
              {p.cat}
            </a>
          ))}
        </div>
        <Cards items={category ? [category] : featured} />
      </section>
    );
  return (
    <section className="wrap legal section">
      <em>Error 404</em>
      <h1>¿Dónde se habrá metido?</h1>
      <p>No encontramos esta página. Prueba con una búsqueda.</p>
      <a className="under" href={base}>
        Inicio
      </a>{" "}
      ·{" "}
      <a className="under" href={base + "catalogo"}>
        Catálogo
      </a>
      <SearchBox />
    </section>
  );
}
function App() {
  const [panel, open] = useState<Panel>("");
  const [lines, save] = useState<Line[]>(() => {
    try {
      const a = JSON.parse(localStorage.getItem("daily-cart-v1") || "[]");
      return a.filter(
        (l: Line) =>
          Number.isInteger(l.q) &&
          l.q > 0 &&
          products[l.i]?.prices[l.v] &&
          colors[l.c],
      );
    } catch {
      return [];
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem("daily-cart-v1", JSON.stringify(lines));
    } catch {}
  }, [lines]);
  useEffect(() => {
    document.title =
      (product?.name ||
        category?.cat ||
        page?.[0] ||
        (route === "catalogo"
          ? "Catálogo"
          : route
            ? "Página no encontrada"
            : "Lo útil de cada día")) + " · DailyShop";
    if (!offline && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.16 });
      return () => lenis.destroy();
    }
  }, []);
  function change(l: Line, n: number) {
    save((prev) =>
      prev.some((a) => key(a) === key(l))
        ? prev
            .map((a) => (key(a) === key(l) ? { ...a, q: a.q + n } : a))
            .filter((a) => a.q > 0)
        : [...prev, l],
    );
  }
  function add(p: Product, v = 0, c = 0) {
    change({ i: p.i, v, c, q: 1 }, 1);
    open("Cesta");
  }
  return (
    <Shop.Provider
      value={{ open, add, count: lines.reduce((n, l) => n + l.q, 0) }}
    >
      <Header />
      <main>
        <Content />
      </main>
      <Footer />
      {panel && (
        <Drawer title={panel} close={() => open("")}>
          {panel === "Buscar" ? (
            <SearchBox />
          ) : panel === "Menú" ? (
            <MenuLinks />
          ) : (
            <Basket lines={lines} change={change} />
          )}
        </Drawer>
      )}
    </Shop.Provider>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
