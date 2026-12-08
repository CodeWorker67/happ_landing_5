export default function HeroSection() {
  return (
    <section
      id="top"
      style={{
        position: 'relative',
        padding: 'clamp(40px,5vw,64px) clamp(20px,4vw,56px) clamp(28px,4vw,40px)',
        overflow: 'hidden',
        background: '#fff',
      }}
    >
      <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
        <h1
          style={{
            fontSize: 'clamp(38px,4.8vw,66px)',
            fontWeight: 800,
            letterSpacing: -2.4,
            lineHeight: 1.02,
            margin: '0 0 8px',
            textWrap: 'balance',
          }}
        >
          VPS, который не придётся менять.
        </h1>
        <p
          style={{
            fontSize: 'clamp(17px,1.4vw,20px)',
            color: '#5A5A6A',
            lineHeight: 1.35,
            margin: 0,
            textWrap: 'pretty',
          }}
        >
          все тарифы = 5 устройств
        </p>
      </div>
    </section>
  );
}
