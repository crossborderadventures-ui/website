import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteHeader from "../components/site-header";
import SiteFooter from "../components/site-footer";

type Card = { category: string; title: string; copy: string; image: string };
type PageContent = {
  nav: string; eyebrow: string; title: string; emphasis: string; intro: string;
  heroImage: string; heroPosition: string; sectionEyebrow: string; sectionTitle: string;
  sectionCopy: string; pillars: { number: string; title: string; copy: string }[];
  experiences: Card[]; closing: string; cta: string; message: string;
};

const pages: Record<string, PageContent> = {
  "motorcycle-tours": {
    nav: "Motorcycle Tours", eyebrow: "EXTRAORDINARY ROADS. REMARKABLE EXPERIENCES.",
    title: "GO BEYOND", emphasis: "THE ROAD.",
    intro: "Premium guided motorcycle tours across India and beyond—built around extraordinary roads, remote destinations and experiences worth remembering.",
    heroImage: "/hero-image.jpg", heroPosition: "center 48%",
    sectionEyebrow: "THE JOURNEY IS THE DESTINATION",
    sectionTitle: "More than miles. A story worth bringing home.",
    sectionCopy: "Every tour is shaped by route intelligence, experienced ride leadership, thoughtful logistics and meaningful local experiences. Come for the roads. Return with much more.",
    pillars: [
      { number: "01", title: "India expeditions", copy: "Explore high Himalayan passes, remote valleys, the eastern frontier and the roads less travelled." },
      { number: "02", title: "International motorcycle tours", copy: "Discover new landscapes and riding cultures through professionally curated journeys beyond India." },
      { number: "03", title: "Professional ride management", copy: "Small groups, experienced leaders, contingency planning and on-ground support throughout the journey." }
    ],
    experiences: [
      { category: "HIGH ALTITUDE · INDIA", title: "Himalayan high country", copy: "Ladakh, Spiti and mountain roads where every turn opens a new perspective.", image: "/hero-image.jpg" },
      { category: "THE EASTERN FRONTIER · INDIA", title: "Unexplored Arunachal", copy: "Remote valleys, frontier roads and living cultural traditions in India's northeast.", image: "/hero-vietnam.jpg" },
      { category: "INTERNATIONAL", title: "Beyond borders", copy: "International riding experiences designed around discovery, connection and the road.", image: "/hero-vietnam.jpg" }
    ],
    closing: "Your next great ride starts with a conversation.", cta: "PLAN YOUR MOTORCYCLE TOUR",
    message: "Hello Crossborder Adventures, I’d like to enquire about a motorcycle tour."
  },
  "car-jeep-safaris": {
    nav: "Car & Jeep Safaris", eyebrow: "FOUR WHEELS. WIDE OPEN HORIZONS.",
    title: "TAKE THE", emphasis: "LONGER WAY.",
    intro: "Curated driving journeys and 4×4 safaris across remarkable landscapes—combining route discovery, capable vehicles and considered expedition planning.",
    heroImage: "/hero-vietnam.jpg", heroPosition: "center 52%",
    sectionEyebrow: "BUILT FOR THE DRIVE",
    sectionTitle: "The road changes. The spirit stays.",
    sectionCopy: "From scenic road journeys to demanding off-road terrain, we plan driving experiences around the landscape, vehicle capability, group and the moments along the way.",
    pillars: [
      { number: "01", title: "Scenic road journeys", copy: "Explore memorable driving routes with carefully planned stages, stays and local experiences." },
      { number: "02", title: "4×4 and Jeep safaris", copy: "Get off the familiar road with terrain-aware planning, suitable routes and experienced support." },
      { number: "03", title: "Private and group drives", copy: "Experiences for friends, families, owner communities and corporate groups." }
    ],
    experiences: [
      { category: "4×4 EXPEDITIONS", title: "Beyond the tarmac", copy: "Discover trails and remote landscapes through responsible, well-planned off-road drives.", image: "/hero-image.jpg" },
      { category: "SCENIC DRIVING", title: "Roads worth taking slowly", copy: "A considered itinerary built around remarkable roads, stays and local discovery.", image: "/hero-vietnam.jpg" },
      { category: "PRIVATE SAFARIS", title: "Your group. Your route.", copy: "Plan a tailored driving experience around your vehicle, pace and interests.", image: "/hero-image.jpg" }
    ],
    closing: "Tell us what kind of drive you have in mind.", cta: "PLAN A CAR OR JEEP SAFARI",
    message: "Hello Crossborder Adventures, I’d like to enquire about a car or Jeep safari."
  },
  "off-road-training": {
    nav: "Off-Road Training", eyebrow: "SKILL BUILDS FREEDOM.",
    title: "RIDE WITH", emphasis: "CONFIDENCE.",
    intro: "Practical off-road and adventure riding training to build stronger fundamentals, better judgement and the confidence to travel further.",
    heroImage: "/hero-image.jpg", heroPosition: "center 55%",
    sectionEyebrow: "FROM FIRST TRAIL TO BIGGER JOURNEYS",
    sectionTitle: "Capability before kilometres.",
    sectionCopy: "Good training is progressive, practical and grounded in real riding conditions. Build a stronger foundation before taking on more demanding terrain and longer expeditions.",
    pillars: [
      { number: "01", title: "Off-road fundamentals", copy: "Develop body position, balance, braking, throttle control and terrain awareness." },
      { number: "02", title: "Trail to tour masterclass", copy: "Bridge individual riding skills with the planning and judgement needed for multi-day expeditions." },
      { number: "03", title: "Team and brand programmes", copy: "Purpose-built rider development for dealerships, OEMs, communities and groups." }
    ],
    experiences: [
      { category: "FOUNDATION", title: "Off-road basics", copy: "A structured introduction to machine control and essential trail techniques.", image: "/hero-image.jpg" },
      { category: "MASTERCLASS", title: "From trail to tour", copy: "Connect off-road ability with the demands of multi-day adventure riding.", image: "/hero-vietnam.jpg" },
      { category: "CUSTOM PROGRAMMES", title: "Training for teams", copy: "Discuss tailored sessions for rider communities, dealerships and corporate groups.", image: "/hero-image.jpg" }
    ],
    closing: "Build the skills. Then follow the road.", cta: "ENQUIRE ABOUT TRAINING",
    message: "Hello Crossborder Adventures, I’d like to enquire about off-road training."
  },
  "private-experiences": {
    nav: "Private Experiences", eyebrow: "YOUR JOURNEY. YOUR TERMS.",
    title: "MADE FOR", emphasis: "YOUR KIND OF ROAD.",
    intro: "Private motorcycle, automotive and 4×4 experiences shaped around your interests, pace, group and idea of a perfect journey.",
    heroImage: "/hero-image.jpg", heroPosition: "center 50%",
    sectionEyebrow: "PERSONAL BY DESIGN",
    sectionTitle: "Not a package. A considered plan.",
    sectionCopy: "Start with the experience you want. We bring together route intelligence, practical logistics, trusted leadership and thoughtful local moments to shape the journey around you.",
    pillars: [
      { number: "01", title: "A route around you", copy: "Choose the destination, pace, duration and kind of terrain that feels right for your group." },
      { number: "02", title: "The right level of support", copy: "Discuss ride leadership, support vehicles, accommodation and logistics to suit the journey." },
      { number: "03", title: "Experiences beyond the road", copy: "Make room for local food, culture, heritage and meaningful encounters along the way." }
    ],
    experiences: [
      { category: "PRIVATE MOTORCYCLE JOURNEYS", title: "Ride your own route", copy: "A personally planned motorcycle journey for friends, family or a private riding group.", image: "/hero-image.jpg" },
      { category: "PRIVATE DRIVING EXPERIENCES", title: "Take the longer way", copy: "A considered driving or 4×4 experience shaped around roads, terrain and time together.", image: "/hero-vietnam.jpg" },
      { category: "SPECIAL INTEREST", title: "A journey with a purpose", copy: "Build an itinerary around photography, culture, food, heritage or a personal milestone.", image: "/hero-image.jpg" }
    ],
    closing: "Tell us what an unforgettable journey looks like to you.", cta: "PLAN A PRIVATE EXPERIENCE",
    message: "Hello Crossborder Adventures, I’d like to plan a private experience."
  },
  "oem-brands": {
    nav: "OEM Brands", eyebrow: "BRING PEOPLE CLOSER TO THE BRAND.",
    title: "EXPERIENCES", emphasis: "THAT CONNECT.",
    intro: "Premium motorcycle and automotive activations, customer rides, dealership programmes, training and motorsport experiences delivered with operational care.",
    heroImage: "/hero-vietnam.jpg", heroPosition: "center 50%",
    sectionEyebrow: "BUILT AROUND YOUR OBJECTIVE",
    sectionTitle: "From brief to road-ready.",
    sectionCopy: "We combine adventure expertise, professional event operations and on-ground delivery to create experiences that engage customers and strengthen brand relationships.",
    pillars: [
      { number: "01", title: "OEM and dealership activations", copy: "Customer rides, product experiences, dealer engagement and launches that put the machine in its element." },
      { number: "02", title: "Motorsport and driving formats", copy: "TSD rallies, motorsport events, roadshows and curated automotive experiences." },
      { number: "03", title: "Training and corporate programmes", copy: "Rider development, team experiences and tailored programmes for customers, partners and employees." }
    ],
    experiences: [
      { category: "CUSTOMER & DEALER ENGAGEMENT", title: "Make the product the experience", copy: "Create meaningful time on the road through customer rides and dealership programmes.", image: "/hero-image.jpg" },
      { category: "MOTORSPORT & EVENTS", title: "Built on experience", copy: "Explore rally formats, technical events and specialist event operations.", image: "/hero-vietnam.jpg" },
      { category: "CORPORATE & COMMUNITY", title: "Bring people together", copy: "Shared challenges and memorable experiences designed around your audience.", image: "/hero-image.jpg" }
    ],
    closing: "Have a brief in mind? Let’s put it on the road.", cta: "DISCUSS AN OEM PARTNERSHIP",
    message: "Hello Crossborder Adventures, I’d like to discuss an OEM, dealership or brand activation."
  },
  about: {
    nav: "About", eyebrow: "THE PEOPLE BEHIND THE JOURNEY.",
    title: "BUILT ON", emphasis: "EXPERIENCE.",
    intro: "Crossborder Adventures creates professionally curated motorcycle and automotive journeys shaped by exploration, responsible adventure and meaningful connections.",
    heroImage: "/hero-image.jpg", heroPosition: "center 46%",
    sectionEyebrow: "OUR APPROACH",
    sectionTitle: "Adventure should feel expansive. The work behind it should feel considered.",
    sectionCopy: "We believe the best journeys bring together extraordinary roads, local culture, professional planning and people who make the experience matter. Our role is to take care of the details so travellers can be present for the journey.",
    pillars: [
      { number: "01", title: "Route intelligence", copy: "Routes and detours chosen for what they reveal—not simply where they lead." },
      { number: "02", title: "Professional preparation", copy: "Experienced leadership, practical logistics and contingency planning for changing conditions." },
      { number: "03", title: "Meaningful experiences", copy: "Every journey should make room for local culture, heritage, food or a moment beyond the road." }
    ],
    experiences: [
      { category: "OUR PURPOSE", title: "Go beyond the road", copy: "Create journeys that build confidence, friendships and memories that last.", image: "/hero-image.jpg" },
      { category: "OUR PEOPLE", title: "Experience on the ground", copy: "A team shaped by adventure riding, motorsport and professional event operations.", image: "/hero-vietnam.jpg" },
      { category: "OUR PROMISE", title: "Well planned. Never ordinary.", copy: "Bring care, clarity and dependable support to every experience we create.", image: "/hero-image.jpg" }
    ],
    closing: "Get to know the team. Then let’s find a road to share.", cta: "TALK TO CROSSBORDER",
    message: "Hello Crossborder Adventures, I’d like to know more about your team and experiences."
  },
  "contact-us": {
    nav: "Contact Us", eyebrow: "YOUR NEXT STORY STARTS HERE.",
    title: "WHERE DO YOU", emphasis: "WANT TO GO?",
    intro: "A weekend away, a road across the mountains, a private expedition or a brand experience—tell us what you have in mind.",
    heroImage: "/hero-image.jpg", heroPosition: "center 48%",
    sectionEyebrow: "START WITH A CONVERSATION",
    sectionTitle: "Every great journey starts somewhere.",
    sectionCopy: "Speak with the Crossborder Adventures team about motorcycle tours, car and Jeep safaris, off-road training, private experiences or OEM partnerships. We’ll help you take the next step.",
    pillars: [
      { number: "01", title: "Call us", copy: "+91 93563 78178 · Speak directly with our team about your enquiry." },
      { number: "02", title: "Write to us", copy: "crossborderadventures@gmail.com · Share your plans and preferred dates." },
      { number: "03", title: "Connect socially", copy: "Follow our journeys on Instagram or message us directly on WhatsApp." }
    ],
    experiences: [
      { category: "PHONE", title: "+91 93563 78178", copy: "Call to discuss your plans and the right experience for you.", image: "/hero-image.jpg" },
      { category: "EMAIL", title: "crossborderadventures@gmail.com", copy: "Send your enquiry, preferred dates and group details.", image: "/hero-vietnam.jpg" },
      { category: "VISIT", title: "Pune, Maharashtra, India", copy: "Connect with the Crossborder Adventures team.", image: "/hero-image.jpg" }
    ],
    closing: "Tell us where you want to go. We’ll help plan the way.", cta: "MESSAGE US ON WHATSAPP",
    message: "Hello Crossborder Adventures, I’d like to discuss an upcoming experience."
  }
};

export function generateStaticParams() {
  return Object.keys(pages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = pages[slug];
  return page ? { title: `${page.nav} | Crossborder Adventures`, description: page.intro } : {};
}

export default async function SectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages[slug];
  if (!page) notFound();
  const wa = "919356378178";
  const enquiry = `https://wa.me/${wa}?text=${encodeURIComponent(page.message)}`;
  const isContact = slug === "contact-us";
  return (
    <>
      <SiteHeader />
      <main className="section-page">
        <section className="section-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(8,10,11,.94) 0%,rgba(8,10,11,.72) 43%,rgba(8,10,11,.18) 100%),linear-gradient(0deg,rgba(8,10,11,.52),transparent 38%),url('${page.heroImage}')`, backgroundPosition: page.heroPosition }}>
          <div className="section-hero-content">
            <p className="eyebrow light"><i /> {page.eyebrow}</p>
            <h1>{page.title}<br /><em>{page.emphasis}</em></h1>
            <p>{page.intro}</p>
            <div className="section-hero-actions">
              <a className="button gold" href={isContact ? enquiry : enquiry}>{page.cta} <b>↗</b></a>
              <a className="button hero-secondary" href="#discover">DISCOVER MORE</a>
            </div>
          </div>
          <span className="section-hero-coordinate">CROSSBORDER · INDIA</span>
          <a className="scroll-explore" href="#discover"><span>SCROLL TO EXPLORE</span><i aria-hidden="true">⌄</i></a>
        </section>
        <section id="discover" className="section-page-intro section-pad">
          <p className="eyebrow"><i /> {page.sectionEyebrow}</p>
          <div className="section-page-intro-grid"><h2>{page.sectionTitle}</h2><p>{page.sectionCopy}</p></div>
        </section>
        <section className="section-page-pillars">
          {page.pillars.map((item) => <article key={item.number}><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div><b>↗</b></article>)}
        </section>
        <section className="section-page-collection section-pad">
          <div className="section-head"><div><p className="eyebrow"><i /> {isContact ? "CONTACT THE TEAM" : "EXPLORE CROSSBORDER"}</p><h2>{isContact ? "We’re here to help." : <>Find your <em>next horizon.</em></>}</h2></div>
            {isContact ? <a className="arrow-link" href="mailto:crossborderadventures@gmail.com">Email our team <span>↗</span></a> : <a className="arrow-link" href="/contact-us">Talk to our team <span>↗</span></a>}
          </div>
          <div className="section-page-cards">
            {page.experiences.map((item, index) => <article className="section-page-card" key={item.title}>
              <div className="section-page-card-image" style={{ backgroundImage: `linear-gradient(0deg,rgba(8,10,11,.56),transparent 60%),url('${item.image}')` }}><span>0{index + 1} / 03</span><b>↗</b></div>
              <p className="eyebrow">{item.category}</p><h3>{item.title}</h3><p>{item.copy}</p>
              {isContact && index === 0 && <a className="arrow-link" href="tel:+919356378178">CALL NOW <span>↗</span></a>}
              {isContact && index === 1 && <a className="arrow-link" href="mailto:crossborderadventures@gmail.com">SEND EMAIL <span>↗</span></a>}
            </article>)}
          </div>
        </section>
        <section className="section-page-cta">
          <p className="eyebrow light"><i /> YOUR NEXT STORY STARTS HERE</p><h2>{page.closing}</h2>
          <a className="button gold" href={enquiry}>{page.cta} <b>↗</b></a>
          {isContact && <div className="contact-social-actions">
            <a href="https://www.instagram.com/crossborderadventures/" target="_blank" rel="noopener noreferrer">INSTAGRAM ↗</a>
            <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer">WHATSAPP ↗</a>
          </div>}
        </section>
      </main>
      <SiteFooter />
      <div className="mobile-bar"><a href="/motorcycle-tours">EXPLORE</a><a className="mobile-bar-primary" href={enquiry}>ENQUIRE NOW <span>↗</span></a><a href={`https://wa.me/${wa}`}>WHATSAPP</a></div>
    </>
  );
}
