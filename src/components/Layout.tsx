import { Outlet } from "react-router-dom";
import NavbarMenuPill from "@/components/navbars/NavbarMenuPill";
import FooterWordmarkLanding from "@/components/sections/footer/FooterWordmarkLanding";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarMenuPill
          brand="SIRIUS STAR GROUP"
          logoSrc="https://storage.googleapis.com/webild/users/user_3NchH6Tsj2pyWyDF08xmS1ao0yu/uploaded-1797598733928-dma1q7vx.png"
          navItems={[
            {
              name: "О холдинге",
              href: "#about"
            },
            {
              name: "Направления",
              href: "#services"
            },
            {
              name: "Цифры",
              href: "#metrics"
            },
            {
              name: "Проекты",
              href: "#gallery"
            },
            {
              name: "Контакты",
              href: "#contact"
            }
          ]}
          contact={{
            text: "+7 778 007 77 88",
            href: "https://wa.me/77780077788"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer" className="relative z-[45]">
        <FooterWordmarkLanding
          brand="SIRIUS STAR GROUP"
          links={[
            {
              text: "Политика конфиденциальности",
              href: "#"
            },
            {
              text: "Проекты",
              href: "#gallery"
            },
            {
              text: "Услуги",
              href: "#services"
            },
            {
              text: "Контакты",
              href: "#contact"
            }
          ]}
          tagline="Холдинг полного цикла: события, медиа и технологии. С 2007 года в Алматы."
          copyright="© 2026 ТОО «SIRIUS STAR GROUP», БИН 250740025912. г. Алматы, пр. Аль-Фараби, 100."
        />
      </footer>
    </div>
  );
}
