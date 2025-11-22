const highlights = [
  {
    title: "ترحيب حار",
    description: "كلمات نابضة بالحياة تعبر عن روح الضيافة العربية."
  },
  {
    title: "تصميم أنيق",
    description: "واجهة شاعرية بخطوط مريحة، ألوان ليلية، وحركة ضوء جذابة."
  },
  {
    title: "جاهز للنشر",
    description: "واجهة مبنية على Next.js يمكن رفعها فوراً إلى Vercel."
  }
];

export default function Home() {
  return (
    <main style={{ display: "grid", placeItems: "center", padding: "4rem 1.5rem" }}>
      <article
        style={{
          width: "min(960px, 100%)",
          borderRadius: "32px",
          background: "linear-gradient(145deg, rgba(30, 64, 175, 0.5), rgba(8, 145, 178, 0.35))",
          border: "1px solid rgba(148, 163, 184, 0.45)",
          padding: "clamp(2.5rem, 4vw, 3.5rem)",
          boxShadow: "0 25px 60px rgba(15, 23, 42, 0.45)",
          backdropFilter: "blur(18px)",
          textAlign: "right"
        }}
      >
        <header style={{ display: "grid", gap: "0.75rem" }}>
          <span
            className="arabic"
            style={{
              fontSize: "clamp(3rem, 8vw, 5.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.05em",
              lineHeight: 1
            }}
          >
            أهلاً وسهلاً
          </span>
          <h2
            className="arabic"
            style={{
              fontSize: "clamp(1.3rem, 2.5vw, 1.9rem)",
              fontWeight: 500,
              color: "#e2e8f0",
              margin: 0
            }}
          >
            مساحتك الرقمية للترحيب بالعالم بكل حب ودفء.
          </h2>
          <p style={{ color: "#cbd5f5", fontSize: "1.05rem", lineHeight: 1.8, margin: "0.25rem 0 0" }}>
            صُممت هذه الصفحة لتكون استقبالاً أنيقاً لأي نشاط أو فكرة جديدة. انسج قصتك، شارك شغفك، ودع
            العالم يبادلك التحية.
          </p>
        </header>

        <section
          style={{
            marginTop: "2.75rem",
            display: "grid",
            gap: "1.75rem",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))"
          }}
        >
          {highlights.map(({ title, description }) => (
            <div
              key={title}
              style={{
                padding: "1.5rem",
                borderRadius: "20px",
                background: "rgba(15, 23, 42, 0.55)",
                border: "1px solid rgba(148, 163, 184, 0.25)",
                boxShadow: "inset 0 1px 0 rgba(148, 163, 184, 0.08)",
                display: "grid",
                gap: "0.75rem"
              }}
            >
              <h3 className="arabic" style={{ margin: 0, fontSize: "1.25rem", color: "#f8fafc" }}>
                {title}
              </h3>
              <p style={{ margin: 0, color: "#cbd5f5", lineHeight: 1.7 }}>{description}</p>
            </div>
          ))}
        </section>

        <footer
          style={{
            marginTop: "3rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid rgba(148, 163, 184, 0.3)",
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <p className="arabic" style={{ margin: 0, color: "#e2e8f0", fontSize: "1.05rem" }}>
            نورت الصفحة!
          </p>
          <a
            href="mailto:welcome@example.com"
            className="cta arabic"
          >
            تواصل معنا
          </a>
        </footer>
      </article>
    </main>
  );
}
