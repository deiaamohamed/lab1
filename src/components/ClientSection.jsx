import "../styles/clients.css";

export default function ClientsSection() {
  return (
    <section className="clients" dir="rtl">
      <div className="container">
        <h2 className="clients-title">
          تعرف علي <span>عملائنا</span>
        </h2>

        <div className="clients-logos">
          <img
            src="https://kemetconstructing.com/img/Logos/modn.png"
            alt="MODON"
          />
          <img
            src="https://kemetconstructing.com/img/Logos/alsare3.png"
            alt="THABAT"
          />
          <img
            src="https://kemetconstructing.com/img/Logos/afras.png"
            alt="Client 3"
          />
          <img
            src="https://kemetconstructing.com/img/Logos/lastone.png"
            alt="Client 4"
          />
          <img
            src="https://kemetconstructing.com/img/Logos/sabat.png"
            alt="AFRAS"
          />
        </div>
      </div>
    </section>
  );
}
