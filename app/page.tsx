import Image from "next/image";


export default function Home() {
  return (
    <main>
      <header className="hero">
      <Image
        src="/images/KB_LOGO_1.png"
        alt="Restaurante"
        width={250}
        height={250}
        priority
        
      />

        <div className="hero-text">
          <h1>KINOS</h1><h2>BURGERS</h2>
          
          <p>Hamburguesas artesanales</p>
        </div>
      </header>

      <section>
        <h2>Servicios</h2>
        <ul>
          <h3>Hamburguesas 🍔</h3>
            <li>Kino Burger Sencilla(Carne de res, queso amarillo, lechuga, jitomate, cebolla y aderezo de la casa.)....................$120</li>
            <li>Double Kino Burger(Doble carne de res, doble queso, lechuga, jitomate, cebolla y aderezo de la casa.)...............$180</li>
            <li>Cheese Kino Burger (Carne de res con extra queso, lechuga, jitomate, cebolla y aderezo de la casa)...................$160</li>
          <h3>Kino Papas 🍟</h3>
            <li>Kino Papas Clásicas(Papas a la francesa crujientes con un toque de sal.).....................................................$80</li>
            <li>Kino Papas con Queso(Papas doradas bañadas en queso derretido.)...............................................................$100</li>
            <li>Kino Papas Supremas(Papas con carne y queso fundido ).........................................................................$150</li>
        </ul>
      </section>

      <section>
        <h2>Horario</h2>
        <p>Viernes A Domingo : 7:00 PM - 2:00 AM</p>
      </section>

      <section>
        <h2>Contacto</h2>
          <div className="contact-buttons">
            <a
              href="https://wa.me/5215555555555"
              target="_blank"
              rel="noopener noreferrer"
              className="btn whatsapp"
            >
              WhatsApp
            </a>
    
            <a
              href="https://facebook.com/kinosburgers"
              target="_blank"
              rel="noopener noreferrer"
              className="btn facebook"
            >
              Facebook
            </a>
          </div>
      </section>
    </main>
  );
}
