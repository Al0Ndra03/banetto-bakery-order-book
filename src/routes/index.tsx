import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Wheat, Coffee, Heart, Sunrise, MapPin, Clock, Phone, Star, Menu, X, Instagram } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { OrderForm } from '@/components/order-form';
import { products } from '@/lib/bakery';
import storefront from '@/assets/storefront-banetto.jpg.asset.json';
import collection from '@/assets/bakery-collection.jpg';
import coffee from '@/assets/coffee-banetto.jpg';
import cuceiLogo from '@/assets/cucei-logo.png.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'BANETTO · Panadería Boutique de Masa Madre en Guadalajara' },
    { name: 'description', content: 'Pan dulce y salado de fermentación natural, café de especialidad y pedidos especiales en BANETTO, Guadalajara. Visítanos en Justo Sierra 2117.' },
    { property: 'og:title', content: 'BANETTO · Panadería Boutique de Masa Madre' },
    { property: 'og:description', content: 'Pan recién horneado y café de especialidad en el corazón de Guadalajara. Descubre nuestro menú y encarga tu pan.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});
const links = [['Nosotros','nosotros'],['Menú','menu'],['Reseñas','resenas'],['Pedidos','pedidos'],['Ubicación','ubicacion']] as const;
const reviews = [
  { name: 'Mariana R.', initials: 'MR', text: 'El cruasán de almendra es una delicia. Crujiente por fuera y suave por dentro. Mi nueva parada favorita para comenzar el día.' },
  { name: 'Carlos G.', initials: 'CG', text: 'La hogaza de masa madre tiene un sabor increíble. Se nota el cuidado en cada pan. Y el capuchino es el acompañamiento perfecto.' },
  { name: 'Andrea L.', initials: 'AL', text: 'Un lugar pequeño y muy acogedor. El café es buenísimo y siempre te reciben con una sonrisa. ¡El rol de canela es imperdible!' },
];
function Stars() { return <span className="stars" aria-label="5 estrellas">{[1,2,3,4,5].map(i => <Star key={i} aria-hidden="true" />)}</span>; }
function Index() {
  const [category,setCategory] = useState<'bakery'|'coffee'>('bakery');
  const [mobileOpen,setMobileOpen] = useState(false);
  const [selectedProduct,setSelectedProduct] = useState('');
  function order(name: string) { setSelectedProduct(name); document.getElementById('pedidos')?.scrollIntoView({ behavior: 'smooth' }); }
  return <>
    <header className="site-header"><div className="container nav-inner">
      <a className="wordmark" href="#inicio" aria-label="BANETTO inicio">BANETTO<span>PANADERÍA BOUTIQUE · MASA MADRE</span></a>
      <nav className="desktop-nav" aria-label="Navegación principal">{links.map(([name,id]) => <a key={id} href={`#${id}`}>{name}</a>)}</nav>
      <Button asChild variant="bakery" className="nav-order"><a href="#pedidos">Hacer Pedido <ArrowUpRight /></a></Button>
      <Button variant="ghost" size="icon" className="mobile-toggle" aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</Button>
    </div>{mobileOpen && <nav className="mobile-nav" aria-label="Navegación móvil">{links.map(([name,id]) => <a key={id} href={`#${id}`} onClick={() => setMobileOpen(false)}>{name}</a>)}</nav>}</header>
    <main>
      <section className="hero" id="inicio">
        <img className="hero-photo" src={storefront.url} alt="Fachada de BANETTO: letrero de madera, ventanales de cristal y barra de nogal" width={1080} height={1323} fetchPriority="high" />
        <div className="container hero-inner"><div className="hero-content">
          <p className="eyebrow"><Wheat size={16} /> HECHO A MANO. HORNEADO CON ALMA.</p>
          <h1>Panadería Boutique<br />de <em>Masa Madre</em><br />en Guadalajara</h1>
          <p className="hero-description">Pan dulce y salado horneado diariamente con fermentación natural y café de especialidad.</p>
          <div className="hero-actions"><Button asChild variant="bakery" size="lg"><a href="#menu">Ver Menú <ArrowUpRight /></a></Button><Button asChild variant="heroOutline" size="lg"><a href="#pedidos">Encargar Pan <Wheat /></a></Button></div>
        </div></div>
        <div className="container hero-bottom"><span><MapPin /> JUSTO SIERRA · GUADALAJARA, JALISCO</span><a className="hero-scroll" href="#nosotros">Un poquito de nuestra historia <ArrowDown size={13} /></a></div>
      </section>
      <div className="trust-strip"><div className="container trust-inner">{[[Wheat,'100% masa madre'],[Sunrise,'Horneado cada día'],[Coffee,'Café de especialidad'],[Heart,'Hecho con cariño']].map(([Icon,label],i) => { const Mark = Icon as typeof Wheat; return <div className="trust-item" key={String(label)}><Mark /><span>{String(label)}</span>{i < 3 && <span className="trust-dot">·</span>}</div>; })}</div></div>
      <section className="section" id="nosotros"><div className="container about-grid">
        <div className="about-image-wrap"><img className="about-photo" src={collection} alt="Pan artesanal, cruasán, rol y quiche horneados con cuidado" width={1536} height={1024} loading="lazy" /><div className="artisan-seal"><span>FERMENTACIÓN</span><Wheat /><span>100% NATURAL</span></div></div>
        <div><p className="eyebrow">EL TIEMPO ES NUESTRO INGREDIENTE</p><h2>Nuestra Esencia</h2><p className="section-copy">Creemos en las cosas bien hechas. En el aroma del pan recién horneado, en la primera taza de café y en esos pequeños momentos que hacen especial un día cualquiera.</p><p className="section-copy">En BANETTO, cada hogaza nace de nuestra masa madre: harina, agua y tiempo, sin levadura comercial. Fermentamos con paciencia y horneamos diariamente para llevar a tu mesa un pan honesto, lleno de sabor.</p><p className="section-copy">Un rincón acogedor en Ladrón de Guevara / Americana, donde el pan artesanal y el café de especialidad se encuentran.</p><div className="about-rule" /><p className="about-signature">Pan con historia. Café con calma.</p></div>
      </div></section>
      <section className="section menu-section" id="menu"><div className="container">
        <div className="section-heading"><p className="eyebrow">RECIÉN HORNEADO, SIEMPRE</p><h2>Del Horno a tu Mesa</h2><p>Pequeños placeres, ingredientes honestos y mucho corazón.</p></div>
        <div className="menu-tabs" role="tablist" aria-label="Categorías del menú"><Button role="tab" aria-selected={category === 'bakery'} aria-controls="menu-products" variant="menuTab" onClick={() => setCategory('bakery')}><Wheat /> Panadería Dulce y Salada</Button><Button role="tab" aria-selected={category === 'coffee'} aria-controls="menu-products" variant="menuTab" onClick={() => setCategory('coffee')}><Coffee /> Cafetería y Bebidas</Button></div>
        <div className="product-grid" id="menu-products" role="tabpanel">{products.filter(p => p.category === category).map((p,i) => <article className="product" key={p.name}>
          <div className="product-image"><img className={category === 'bakery' ? `collage ${p.photo}` : ''} src={category === 'bakery' ? collection : coffee} alt={category === 'bakery' ? p.name : 'Café de especialidad con arte latte'} width={category === 'bakery' ? 1536 : 1024} height={1024} loading="lazy" />{i === 0 && <span className="product-tag">{category === 'bakery' ? 'EL FAVORITO' : 'CAFÉ DE ESPECIALIDAD'}</span>}</div>
          <div className="product-title"><h3>{p.name}</h3><span className="product-price">${p.price} <small>MXN</small></span></div><p>{p.description}</p><Button variant="link" className="product-order" onClick={() => order(p.name)}>Encargar <ArrowUpRight /></Button>
        </article>)}</div><p className="menu-note">Precios en pesos mexicanos · Productos sujetos a disponibilidad del día.</p>
      </div></section>
      <section className="section reviews-section" id="resenas"><div className="container"><div className="section-heading"><p className="eyebrow">MOMENTOS QUE SE COMPARTEN</p><h2>Lo que dicen nuestros clientes</h2></div><div className="rating"><strong>4.6</strong><Stars /><span>en Google</span></div><div className="review-grid">{reviews.map(r => <article className="review" key={r.name}><Stars /><blockquote>“{r.text}”</blockquote><div className="reviewer"><span className="avatar">{r.initials}</span><span>{r.name}</span></div></article>)}</div><p className="review-disclaimer">Testimonios ilustrativos para este proyecto académico. Calificación proporcionada en el proyecto.</p></div></section>
      <section className="section" id="pedidos"><div className="container orders-grid"><div className="order-info"><p className="eyebrow">ALGO ESPECIAL PARA TI</p><h2>Pedidos Especiales<br />y Reservaciones</h2><p className="section-copy">Tu hogaza para la semana, pan para compartir o un detalle para tu próximo evento. Cuéntanos qué tienes en mente y lo preparamos con cariño.</p><a className="order-contact" href="tel:+523316956913"><Phone /> ¿Prefieres llamarnos?<br />+52 33 1695 6913</a><div className="about-rule" /><p className="about-signature">Lo bueno se comparte.</p></div><OrderForm selectedProduct={selectedProduct} /></div></section>
      <section className="section location-section" id="ubicacion"><div className="container location-grid"><div><p className="eyebrow">TU NUEVO RINCÓN FAVORITO</p><h2>Visítanos</h2><div className="location-line"><MapPin /><p>C. Justo Sierra 2117-Loc 4, Col. Ladrón de Guevara / Americana, 44600 Guadalajara, Jal., México</p></div><div className="location-line"><Clock /><p><strong>Lunes a Viernes</strong><br />8:30 AM - 8:30 PM<br /><strong>Sábado y Domingo</strong><br />9:00 AM - 4:00 PM</p></div><a className="location-line" href="tel:+523316956913"><Phone /><span>+52 33 1695 6913</span></a><Button asChild variant="bakery"><a href="https://www.google.com/maps/dir/?api=1&destination=20.6776484%2C-103.3707435" target="_blank" rel="noreferrer">Cómo llegar <ArrowUpRight /></a></Button></div><iframe title="Ubicación de BANETTO en Guadalajara" src="https://maps.google.com/maps?q=20.6776484,-103.3707435&z=16&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div></section>
    </main>
    <footer className="site-footer"><div className="container"><div className="footer-top"><div><a className="wordmark" href="#inicio">BANETTO<span>PANADERÍA BOUTIQUE · MASA MADRE</span></a><p>El sabor de hacer las cosas con tiempo.</p></div><nav className="footer-links" aria-label="Enlaces del pie de página"><a href="#nosotros">Nosotros</a><a href="#menu">Menú</a><a href="#pedidos">Pedidos</a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a><a href="https://wa.me/523316956913" target="_blank" rel="noreferrer" aria-label="WhatsApp"><Phone size={18} /></a></nav></div><div className="academic-footer"><img className="academic-logo" src={cuceiLogo.url} alt="CUCEI · Centro Universitario de Ciencias Exactas e Ingenierías" width={1948} height={750} loading="lazy" /><div className="academic-credits"><p><strong>Alumno:</strong> MARIA ALONDRA CASTILLO GALINDO</p><p><strong>Materia:</strong> DESARROLLO DE APLICACIONES WEB EN LA NUBE Y MOVILES</p><p><strong>Profesor:</strong> ZEUS EMANUEL GUTIERREZ COBIAN</p><p><strong>Calendario:</strong> 2026-B</p></div><p className="copyright">© 2026 BANETTO · Proyecto académico</p></div></div></footer>
  </>;
}
