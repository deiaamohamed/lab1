import "../styles/Hero.css";
export default function HeroSlider() {
  return (
    <section className="hero" dir="rtl">
      <div className="hero-slide active">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1>نبني المستقبل بثقة واحترافية</h1>
          <a href="#contact" className="hero-btn">تواصل معنا</a>
        </div>
      </div>
    </section>
  );
}
