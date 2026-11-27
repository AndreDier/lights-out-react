import Footer from './Footer';
import Hero from './Hero';
import Nav from './Nav';

// Shared page shell used by every page: browser-tab title, header (nav bar and
// hero banner), the page's own content, and the footer.
// React 19 moves the <title> into the document <head> automatically.
export default function Layout({ title = 'Lights Out', heroTitle, heroImage, heroAlt, children }) {
  return (
    <>
      <title>{title}</title>
      <header>
        <Nav />
        <Hero title={heroTitle} image={heroImage} alt={heroAlt} />
      </header>

      <main>{children}</main>

      <Footer />
    </>
  );
}
