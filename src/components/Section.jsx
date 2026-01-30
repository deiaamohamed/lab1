import "../styles/section.css";

export default function Section() {
  return (
    <section className="about-section" dir="rtl">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-md-6">
            <h2 className="about-title">من نحن؟</h2>

            <div className="about-box">
              <p className="about-text">
                في كيميت، نلتزم بتقديم أفضل الحلول في مجال المقاولات والخدمات الهندسية.
                بفضل فريقنا المتخصص والتكنولوجيا المتطورة التي نستخدمها، نقدم خدماتنا
                في البناء، الطرق، والأعمال البيئية بأعلى معايير الجودة والابتكار.
                نضع رضا العملاء في مقدمة أولوياتنا، ونحرص على تنفيذ المشاريع بدقة
                واحترافية، مع ضمان الالتزام بالمواعيد والميزانية. من خلال كيميت،
                يمكنك أن تطمئن إلى أنك تختار شريكًا موثوقًا لمشاريعك.
              </p>
            </div>

            <div className="values-section">
              <h3 className="values-title">قيم الشركة</h3>

              <div className="values-grid">
                <ul>
                  <li>دعم التطور العمراني في المملكة العربية السعودية من خلال مشاريع مميزة</li>
                  <li>الالتزام بالمعايير العالمية في الجودة والسلامة</li>
                  <li>أن تكون الشركة الرائدة في تقديم خدمات المقاولات عبر توفير حلول شاملة ومبتكرة</li>
                </ul>

                <ul>
                  <li>التركيز على استخدام أفضل المواد وأحدث التقنيات لضمان جودة المشاريع</li>
                  <li>تطوير حلول مبتكرة لتلبية احتياجات العملاء</li>
                  <li>الالتزام بالمعايير المهنية وتسليم المشاريع في الوقت المحدد</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-md-6 mb-4 mb-md-0">
            <div className="about-media">
              <video controls poster="https://via.placeholder.com/600x350">
                <source
                  src="https://kemetconstructing.com/VideoPart/Kemet.mp4"
                  type="video/mp4"
                />
              </video>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
