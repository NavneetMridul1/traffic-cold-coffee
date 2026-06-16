import React from "react";

const WHATSAPP_NUMBER = "+91 7348320169";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}`;
const INSTAGRAM_LINK = "https://www.instagram.com/traffic_cold_coffee?igsh=MXFnODlnb3pqdDZ1aA==";
const LOGO_IMAGE = "/assets/traffic-logo.png";
const BRANDED_GLASS_IMAGE = "/assets/branded-glass-prototype.png";

const menuItems = [
  {
    name: "Classic Cold Coffee",
    image: "/assets/classic-cold-coffee.png",
    description: "A smooth chilled classic with rich coffee flavor and balanced sweetness.",
    points: [
      "Rich coffee flavor",
      "Smooth and creamy texture",
      "Perfect balance of sweetness",
      "Served chilled",
    ],
  },
  {
    name: "Chocolate Cold Coffee",
    image: "/assets/chocolate-cold-coffee.png",
    description: "A creamy cold coffee base blended with premium chocolate indulgence.",
    points: [
      "Premium chocolate blend",
      "Rich coffee base",
      "Creamy and indulgent",
      "Served ice cold",
    ],
  },
];

const reasons = [
  ["Premium Ingredients", "Fresh milk and quality coffee.", "M8 3l1.7 3.5 3.9.6-2.8 2.8.7 3.9L8 12l-3.5 1.9.7-3.9L1.4 7.1l3.9-.6L8 3z"],
  ["Perfectly Chilled", "Served at the ideal temperature.", "M12 2v20M5 8h14M7 4l10 16M17 4L7 20"],
  ["Consistent Taste", "Every cup crafted with care.", "M20 6L9 17l-5-5M4 19h16"],
  ["Smooth & Creamy", "Balanced flavor in every sip.", "M4 12c3-6 13-6 16 0-3 6-13 6-16 0z"],
];

const gallery = [
  ["Pouring Shots", "Milk folding into chilled coffee"],
  ["Ice Cubes", "Crystal-cold refreshment"],
  ["Chocolate Drizzle", "A rich indulgent finish"],
  ["Coffee Prep", "Crafted with calm precision"],
  ["Product Closeups", "Creamy texture, bold flavor"],
  ["Lifestyle Moments", "A refreshing pause in motion"],
];

const reviews = [
  "The smoothest cold coffee I've had.",
  "Chocolate Cold Coffee is addictive.",
  "Perfect refreshment anytime.",
];

function App() {
  return (
    <main className="overflow-hidden bg-cream text-navy">
      <Hero />
      <About />
      <BrandedGlass />
      <SignatureMenu />
      <WhyChooseUs />
      {/* <Gallery /> */}
      <Featured />
      {/* <Reviews /> */}
      {/* <Instagram /> */}
      <Connect />
      <Footer />
    </main>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-navy text-white">
      <img
        src="/assets/hero-cold-coffee.png"
        alt="Premium iced cold coffee with ice cubes"
        className="absolute inset-0 h-full w-full object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/82 to-navy/20" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(214,163,106,.25),transparent_28%),radial-gradient(circle_at_78%_70%,rgba(248,245,240,.16),transparent_28%)]" />
      <FloatingIce />
      <nav className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3">
          <span className="grid h-14 w-14 place-items-center overflow-hidden rounded-full border border-caramel/50 bg-white/10 p-1.5 backdrop-blur">
            <img src={LOGO_IMAGE} alt="Traffic Cold Coffee logo" className="h-full w-full rounded-full object-contain" />
          </span>
          <span>
            <span className="block text-sm uppercase tracking-[0.28em] text-caramel">Traffic</span>
            <span className="block text-lg font-bold">Cold Coffee</span>
          </span>
        </a>
        <div className="hidden items-center gap-8 text-sm font-medium text-white/80 md:flex">
          <a href="#menu" className="hover:text-caramel">Menu</a>
          <a href="#gallery" className="hover:text-caramel">Gallery</a>
          <a href="#connect" className="hover:text-caramel">Connect</a>
        </div>
      </nav>
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-92px)] max-w-7xl items-center px-6 pb-20 pt-12 lg:px-8">
        <div className="max-w-3xl animate-rise">
          <p className="mb-5 inline-flex rounded-full border border-caramel/40 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-caramel backdrop-blur">
            Classic & Chocolate Cold Coffee
          </p>
          <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
            Refresh Your Journey with Every Sip
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/82 sm:text-xl">
            Premium handcrafted cold coffee made with rich coffee, fresh milk, and unforgettable flavor.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#menu" className="btn-primary">View Menu</a>
            <a href={INSTAGRAM_LINK} className="btn-secondary" target="_blank" rel="noreferrer">
              Visit Instagram
            </a>
            <a href={WHATSAPP_LINK} className="btn-ghost" target="_blank" rel="noreferrer">
              Contact on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingIce() {
  return (
    <div aria-hidden="true" className="absolute inset-0 z-[1]">
      {[18, 42, 68].map((left, index) => (
        <span
          key={left}
          className="absolute h-8 w-8 rounded-lg border border-white/30 bg-white/10 backdrop-blur-sm"
          style={{
            left: `${left}%`,
            top: `${18 + index * 18}%`,
            animation: `float ${6 + index}s ease-in-out ${index * 0.6}s infinite`,
            transform: `rotate(${index * 18}deg)`,
          }}
        />
      ))}
    </div>
  );
}

function SectionHeader({ eyebrow, title, children }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.32em] text-caramel">{eyebrow}</p>
      <h2 className="text-4xl font-black tracking-tight text-navy sm:text-5xl">{title}</h2>
      {children && <p className="mt-5 text-lg leading-8 text-navy/70">{children}</p>}
    </div>
  );
}

function About() {
  return (
    <section className="bg-cream px-6 py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 rounded-[2rem] bg-white p-8 shadow-premium md:grid-cols-[0.8fr_1.2fr] md:p-12">
        <div className="rounded-[1.5rem] bg-navy p-8 text-white">
          <p className="text-sm uppercase tracking-[0.28em] text-caramel">About Traffic Cold Coffee</p>
          <h2 className="mt-5 text-4xl font-black leading-tight">A refreshing pause in a busy world.</h2>
        </div>
        <div className="flex items-center">
          <p className="text-xl leading-9 text-navy/72">
            Inspired by the daily journey of life, Traffic Cold Coffee was created to offer a refreshing pause in a busy world. Every cup is crafted to deliver smooth texture, rich flavor, and a satisfying cold coffee experience.
          </p>
        </div>
      </div>
    </section>
  );
}

function BrandedGlass() {
  return (
    <section className="relative overflow-hidden bg-white px-6 py-24 lg:px-8">
      <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-[radial-gradient(circle_at_50%_45%,rgba(214,163,106,.28),transparent_42%)] lg:block" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.32em] text-caramel">Our Serving Style</p>
          <h2 className="text-4xl font-black tracking-tight text-navy sm:text-5xl">
            Served in our custom Traffic glass.
          </h2>
          <p className="mt-6 text-lg leading-8 text-navy/70">
            This branded glass prototype shows the experience we are building toward: chilled cold coffee, a clean transparent cup, and the Traffic Cold Coffee mark right at the center.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {["Custom branded cup", "Premium chilled look", "Made for product photos"].map((item) => (
              <div key={item} className="rounded-2xl border border-caramel/25 bg-cream p-4 text-sm font-bold text-navy">
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-caramel/20 blur-3xl" />
          <img
            src={BRANDED_GLASS_IMAGE}
            alt="Traffic Cold Coffee custom branded glass prototype"
            className="relative mx-auto w-full max-w-xl rounded-[2rem] object-cover shadow-premium"
          />
        </div>
      </div>
    </section>
  );
}

function SignatureMenu() {
  return (
    <section id="menu" className="bg-white px-6 py-24 lg:px-8">
      <SectionHeader eyebrow="Signature Menu" title="Two drinks. Full focus.">
        No clutter, no endless café menu — just the two cold coffee favorites crafted to taste consistent every time.
      </SectionHeader>
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
        {menuItems.map((item) => (
          <article key={item.name} className="group overflow-hidden rounded-[2rem] bg-cream shadow-premium transition duration-500 hover:-translate-y-2">
            <div className="relative h-80 overflow-hidden bg-navy">
              <img src={item.image} alt={item.name} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
            </div>
            <div className="p-8">
              <h3 className="text-3xl font-black">{item.name}</h3>
              <p className="mt-3 text-navy/70">{item.description}</p>
              <ul className="mt-6 grid gap-3">
                {item.points.map((point) => (
                  <li key={point} className="flex items-center gap-3 text-navy/82">
                    <span className="h-2 w-2 rounded-full bg-caramel" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function WhyChooseUs() {
  return (
    <section className="bg-navy bg-bean-pattern px-6 py-24 text-white lg:px-8">
      <SectionHeader eyebrow="Why Choose Us" title="Why every sip stands out">
        <span className="text-white/72">Simple details, done properly — that is the whole magic.</span>
      </SectionHeader>
      <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map(([title, text, path]) => (
          <div key={title} className="rounded-[1.5rem] border border-white/10 bg-white/[0.08] p-6 backdrop-blur transition hover:bg-white/[0.12]">
            <svg className="mb-5 h-10 w-10 text-caramel" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d={path} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h3 className="text-xl font-black">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-white/68">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// function Gallery() {
//   return (
//     <section id="gallery" className="bg-cream px-6 py-24 lg:px-8">
//       <SectionHeader eyebrow="Coffee Experience Gallery" title="Made to look as good as it tastes">
//         From ice cubes to chocolate drizzle, every detail keeps the experience premium and refreshing.
//       </SectionHeader>
//       <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
//         {gallery.map(([title, text], index) => (
//           <article key={title} className="group relative min-h-72 overflow-hidden rounded-[1.75rem] shadow-premium">
//             <img
//               src="/assets/coffee-gallery.png"
//               alt={title}
//               className="h-full min-h-72 w-full object-cover transition duration-700 group-hover:scale-110"
//               style={{ objectPosition: `${20 + (index % 3) * 28}% ${30 + Math.floor(index / 3) * 35}%` }}
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent" />
//             <div className="absolute bottom-0 p-6 text-white">
//               <h3 className="text-2xl font-black">{title}</h3>
//               <p className="mt-2 text-sm text-white/74">{text}</p>
//             </div>
//           </article>
//         ))}
//       </div>
//     </section>
//   );
// }

function Featured() {
  return (
    <section className="bg-white px-6 py-24 lg:px-8">
      <SectionHeader eyebrow="Featured" title="Two Signature Favorites">
        A clean visual comparison between the classic smooth sip and the chocolate-rich indulgence.
      </SectionHeader>
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-navy shadow-premium lg:grid-cols-[1fr_auto_1fr]">
        <ComparePanel item={menuItems[0]} align="left" />
        <div className="grid place-items-center bg-caramel px-8 py-8 text-4xl font-black text-navy">VS</div>
        <ComparePanel item={menuItems[1]} align="right" />
      </div>
    </section>
  );
}

function ComparePanel({ item, align }) {
  return (
    <div className={`relative min-h-[520px] p-8 text-white ${align === "right" ? "lg:text-right" : ""}`}>
      <img src={item.image} alt={item.name} className="absolute inset-0 h-full w-full object-cover opacity-72" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/60 to-transparent" />
      <div className="relative z-10 flex h-full flex-col justify-end">
        <h3 className="text-4xl font-black">{item.name}</h3>
        <p className="mt-4 text-white/76">{item.description}</p>
      </div>
    </div>
  );
}

// function Reviews() {
//   return (
//     <section className="bg-cream px-6 py-24 lg:px-8">
//       <SectionHeader eyebrow="Customer Reviews" title="Cold coffee, warm words" />
//       <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
//         {reviews.map((review) => (
//           <figure key={review} className="rounded-[1.5rem] bg-white p-7 shadow-premium">
//             <div className="text-caramel">★★★★★</div>
//             <blockquote className="mt-5 text-xl font-bold leading-8">“{review}”</blockquote>
//           </figure>
//         ))}
//       </div>
//     </section>
//   );
// }

// function Instagram() {
//   return (
//     <section className="bg-white px-6 py-24 lg:px-8">
//       <div className="mx-auto grid max-w-7xl gap-10 rounded-[2rem] bg-navy p-8 text-white shadow-premium lg:grid-cols-[0.8fr_1.2fr] lg:p-12">
//         <div>
//           <p className="text-xs font-bold uppercase tracking-[0.32em] text-caramel">Instagram Showcase</p>
//           <h2 className="mt-4 text-4xl font-black">Follow Us</h2>
//           <p className="mt-5 leading-8 text-white/70">
//             Latest drinks, behind-the-scenes moments, and customer experiences — curated cleanly so the website stays fast and premium.
//           </p>
//           <a href={INSTAGRAM_LINK} target="_blank" rel="noreferrer" className="mt-8 inline-flex rounded-full bg-caramel px-6 py-3 font-bold text-navy transition hover:bg-white">
//             Visit Instagram
//           </a>
//         </div>
//         <div className="grid grid-cols-3 gap-3">
//           {[...Array(6)].map((_, index) => (
//             <div key={index} className="aspect-square overflow-hidden rounded-2xl">
//               <img
//                 src={index % 2 === 0 ? "/assets/classic-cold-coffee.png" : "/assets/chocolate-cold-coffee.png"}
//                 alt="Traffic Cold Coffee Instagram preview"
//                 className="h-full w-full object-cover"
//                 style={{ objectPosition: index % 2 === 0 ? "50% 42%" : "50% 48%" }}
//               />
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

function Connect() {
  return (
    <section id="connect" className="bg-cream px-6 py-24 lg:px-8">
      <SectionHeader eyebrow="Connect With Us" title="Need directions or details?">
        Reach out for quick inquiries, location details, and the latest Traffic Cold Coffee updates.
      </SectionHeader>
      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
        <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="rounded-[1.5rem] bg-white p-8 shadow-premium transition hover:-translate-y-1">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-caramel">WhatsApp</p>
          <h3 className="mt-3 text-3xl font-black">Contact on WhatsApp</h3>
          <p className="mt-3 text-navy/70">Quick inquiries, directions, and current availability.</p>
          <p className="mt-5 font-bold text-coffee">{WHATSAPP_NUMBER}</p>
        </a>
        <a href={INSTAGRAM_LINK} target="_blank" rel="noreferrer" className="rounded-[1.5rem] bg-navy p-8 text-white shadow-premium transition hover:-translate-y-1">
          <p className="text-sm font-bold uppercase tracking-[0.28em] text-caramel">Instagram</p>
          <h3 className="mt-3 text-3xl font-black">Explore Updates</h3>
          <p className="mt-3 text-white/70">Latest coffee moments, behind-the-scenes clips, and customer experiences.</p>
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy px-6 py-10 text-white lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid h-14 w-14 place-items-center overflow-hidden rounded-full border border-caramel/40 bg-white/10 p-1.5">
            <img src={LOGO_IMAGE} alt="Traffic Cold Coffee logo" className="h-full w-full rounded-full object-contain" />
          </span>
          <div>
            <p className="text-2xl font-black">Traffic Cold Coffee</p>
            <p className="mt-1 text-sm text-white/60">Refresh your journey with every sip.</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a href={INSTAGRAM_LINK} className="footer-icon" target="_blank" rel="noreferrer" aria-label="Instagram">
            <img src="/assets/instagram-icon.svg" alt="Instagram" className="h-5 w-5" />
          </a>
          <a href={WHATSAPP_LINK} className="footer-icon" target="_blank" rel="noreferrer" aria-label="WhatsApp">
            <img src="/assets/whatsapp-icon.svg" alt="WhatsApp" className="h-5 w-5" />
          </a>
        </div>
        <p className="text-sm text-white/55">© {new Date().getFullYear()} Traffic Cold Coffee. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default App;
