import { ArrowLeft, SearchX } from 'lucide-react';
import { Link } from 'react-router';

export default function NotFoundPage() {
  return (
    <section style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18, padding: 30, textAlign: 'center' }}>
      <SearchX size={50} color="#C77758" strokeWidth={1.4} />
      <h1 style={{ margin: 0, color: '#173B42', fontFamily: 'Georgia, serif', fontSize: 'clamp(38px, 6vw, 65px)' }}>
        Səhifə tapılmadı
      </h1>
      <p style={{ maxWidth: 450, margin: 0, color: '#6C8083', lineHeight: 1.8 }}>
        Axtardığınız səhifə və ya sənət əsəri mövcud deyil.
      </p>
      <Link to="/artworks" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '14px 22px', borderRadius: 999, background: '#C77758', color: '#FFFFFF', textDecoration: 'none', fontSize: 13, fontWeight: 700 }}>
        <ArrowLeft size={18} />
        Bütün əsərlərə bax
      </Link>
    </section>
  );
}
