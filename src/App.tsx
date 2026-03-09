
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Clock,
  FileText,
  Users,
  BrainCircuit,
  CheckCircle2,
  Instagram,
  MessageCircle,
  Video,
  ChevronRight
} from 'lucide-react';
import './index.css';

const WA_LINK = "https://wa.me/6288991902595?text=Halo%20Admin%20Harumi%20Bimbel!%20Saya%20tertarik%20mendaftar%20bimbingan%20belajar.";

function App() {
  const [billingTab, setBillingTab] = useState<'online' | 'offline'>('offline');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring' as const, stiffness: 100 }
    }
  };

  return (
    <div>
      <nav className="navbar">
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <a href="#beranda">
            <img src="/logo.svg" alt="Harumi Bimbel Logo" height="50" style={{ display: 'block' }} />
          </a>
        </div>
        <div className="nav-links">
          <a href="#beranda" className="nav-link">Beranda</a>
          <a href="#program" className="nav-link">Keunggulan</a>
          <a href="#biaya" className="nav-link">Program & Biaya</a>
        </div>
        <div className="nav-cta">
          <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-secondary">
            <MessageCircle size={20} />
            <span>Hubungi Kami</span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="beranda">
        <div className="container">
          <motion.div
            className="hero-content"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.div variants={itemVariants} className="hero-badge">
              Spesialis Matematika SD • SMP • SMA
            </motion.div>
            <motion.h1 variants={itemVariants} className="hero-title">
              Taklukkan Rumus,<br />Raih Prestasi Maksimal
            </motion.h1>
            <motion.p variants={itemVariants} className="hero-subtitle">
              Bimbingan belajar 1 Guru 1 Siswa (Privat) dengan tutor berpengalaman. Bebas pilih jam belajar, laporan rutin, dan jaminan belajar seru serta mudah dipahami!
            </motion.p>
            <motion.div variants={itemVariants} className="hero-buttons">
              <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                Konsultasi & Daftar <ChevronRight size={20} />
              </a>
              <a href="#program" className="btn btn-secondary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
                Lihat Program
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="program">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2>Mengapa Memilih Harumi Bimbel?</h2>
            <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 2rem' }}>
              Kami menyediakan metode belajar yang personal, fleksibel, terukur, serta pendekatan modern untuk menaklukkan Matematika.
            </p>
          </motion.div>

          <motion.div
            className="features-grid"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.div className="feature-card" variants={itemVariants}>
              <div className="feature-icon-wrapper">
                <Users size={24} />
              </div>
              <h3 className="feature-title">Privat 1 Guru 1 Siswa</h3>
              <p>Fokus belajar maksimal karena perhatian tutor sepenuhnya hanya untuk perkembangan anak.</p>
            </motion.div>

            <motion.div className="feature-card" variants={itemVariants}>
              <div className="feature-icon-wrapper">
                <Clock size={24} />
              </div>
              <h3 className="feature-title">Bebas Pilih Jam</h3>
              <p>Kemudahan menentukan jam belajar yang fleksibel menyesuaikan jadwal anak di sekolah.</p>
            </motion.div>

            <motion.div className="feature-card" variants={itemVariants}>
              <div className="feature-icon-wrapper">
                <FileText size={24} />
              </div>
              <h3 className="feature-title">Report Parents Rutin</h3>
              <p>Ayah/Bunda tidak perlu khawatir, karena kami memberikan laporan perkembangan belajar reguler.</p>
            </motion.div>

            <motion.div className="feature-card" variants={itemVariants}>
              <div className="feature-icon-wrapper">
                <BrainCircuit size={24} />
              </div>
              <h3 className="feature-title">Tutor Sabar & Seru</h3>
              <p>Belajar Matematika tidak lagi menakutkan dengan tutor yang fun dan memecah kebuntuan rumus.</p>
            </motion.div>

            <motion.div className="feature-card" variants={itemVariants}>
              <div className="feature-icon-wrapper">
                <Video size={24} />
              </div>
              <h3 className="feature-title">Kelas Online Terpadu</h3>
              <p>Belajar efektif dari mana saja via Google Meet tanpa mengurangi kualitas interaksi.</p>
            </motion.div>

            <motion.div className="feature-card" variants={itemVariants}>
              <div className="feature-icon-wrapper">
                <MapPin size={24} />
              </div>
              <h3 className="feature-title">Tutor Datang Ke Rumah</h3>
              <p>Lebih nyaman dan aman! Tutor kami siap hadir langsung ke rumah Anda (Offline Privat).</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section" id="biaya">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2>Pilihan Program & Investasi</h2>
            <p style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 2rem' }}>
              Pilih kelas yang paling sesuai dengan kebutuhan belajar putra-putri Anda.
            </p>

            <div className="pricing-tabs">
              <button
                className={`pricing-tab ${billingTab === 'offline' ? 'active' : ''}`}
                onClick={() => setBillingTab('offline')}
              >
                Kelas Offline (Tentor Datang)
              </button>
              <button
                className={`pricing-tab ${billingTab === 'online' ? 'active' : ''}`}
                onClick={() => setBillingTab('online')}
              >
                Kelas Online (GMeet)
              </button>
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={billingTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="pricing-grid"
            >
              {billingTab === 'offline' ? (
                <>
                  <div className="pricing-card">
                    <h3 className="pricing-tier">Peket SD</h3>
                    <div className="pricing-price">Rp 350rb</div>
                    <div className="pricing-duration">/ Bulan</div>
                    <ul className="pricing-features">
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> 2x Pertemuan per Minggu</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Privat 1 Guru 1 Siswa</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Tutor Datang ke Rumah</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Bebas Jam Belajar</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Report Perkembangan</li>
                    </ul>
                    <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ width: '100%' }}>Pilih Paket SD</a>
                  </div>

                  <div className="pricing-card popular">
                    <div className="popular-badge">Paling Diminati</div>
                    <h3 className="pricing-tier" style={{ color: 'var(--primary)' }}>Paket SMP</h3>
                    <div className="pricing-price">Rp 400rb</div>
                    <div className="pricing-duration">/ Bulan</div>
                    <ul className="pricing-features">
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> 2x Pertemuan per Minggu</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Privat 1 Guru 1 Siswa</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Tutor Datang ke Rumah</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Spesialis Matematika</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Report Perkembangan Mingguan</li>
                    </ul>
                    <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ width: '100%' }}>Pilih Paket SMP</a>
                  </div>

                  <div className="pricing-card">
                    <h3 className="pricing-tier">Paket SMA</h3>
                    <div className="pricing-price">Rp 480rb</div>
                    <div className="pricing-duration">/ Bulan</div>
                    <ul className="pricing-features">
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> 2x Pertemuan per Minggu</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Privat 1 Guru 1 Siswa</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Tutor Datang ke Rumah</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Trik Taklukkan Rumus</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Persiapan Ujian Rutin</li>
                    </ul>
                    <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ width: '100%' }}>Pilih Paket SMA</a>
                  </div>
                </>
              ) : (
                <>
                  <div className="pricing-card">
                    <h3 className="pricing-tier">Online SMP</h3>
                    <div className="pricing-price">Rp 350rb</div>
                    <div className="pricing-duration">/ Bulan</div>
                    <ul className="pricing-features">
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> 2x Pertemuan per Minggu</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Privat (Google Meet)</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Tersedia di Seluruh Indonesia</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Bebas Jam Belajar</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Materi & Tugas PDF</li>
                    </ul>
                    <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-secondary" style={{ width: '100%' }}>Daftar Online SMP</a>
                  </div>

                  <div className="pricing-card popular">
                    <div className="popular-badge">Favorit SMA</div>
                    <h3 className="pricing-tier" style={{ color: 'var(--primary)' }}>Online SMA</h3>
                    <div className="pricing-price">Rp 440rb</div>
                    <div className="pricing-duration">/ Bulan</div>
                    <ul className="pricing-features">
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> 2x Pertemuan per Minggu</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Privat (Google Meet)</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Bedah Rumus Kompleks</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Konsultasi PR / Tugas</li>
                      <li className="pricing-feature"><CheckCircle2 className="pricing-feature-icon" size={20} /> Laporan Digital ke Orang Tua</li>
                    </ul>
                    <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ width: '100%' }}>Daftar Online SMA</a>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CTA Bottom */}
      <section style={{ padding: '5rem 0', background: 'var(--primary)', color: 'white', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <h2 style={{ color: 'white', marginBottom: '1.5rem' }}>Siap Meraih Nilai Sempurna?</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.25rem', marginBottom: '2.5rem' }}>
            Jangan biarkan matematika menjadi momok bagi putra-putri Anda. Hubungi kami sekarang dan temukan cara cerdas belajar matematika!
          </p>
          <a href={WA_LINK} target="_blank" rel="noreferrer" className="btn" style={{ background: 'var(--white)', color: 'var(--primary)', padding: '1rem 2.5rem', fontSize: '1.25rem' }}>
            Daftar Sekarang
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div style={{ marginBottom: '1.5rem' }}>
                <img src="/logo.svg" alt="Harumi Bimbel Logo" height="60" style={{ display: 'block' }} />
              </div>
              <p className="footer-desc">
                Penyedia layanan bimbingan belajar privat eksklusif spesialis matematika untuk kemajuan belajar putra-putri Anda.
              </p>
              <div className="social-links">
                <a href="https://www.instagram.com/harumi_bimbel/" target="_blank" rel="noreferrer" className="social-link">
                  <Instagram size={20} />
                </a>
              </div>
            </div>

            <div style={{ minWidth: '200px' }}>
              <h4 style={{ color: 'white', marginBottom: '1.5rem' }}>Kontak Kami</h4>
              <p style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', color: '#9CA3AF' }}>
                <MessageCircle size={18} />
                0889-9190-2595 (Admin WA)
              </p>
            </div>
          </div>
          <div className="footer-bottom">
            &copy; {new Date().getFullYear()} Harumi Bimbel. Made with ❤️ for Education.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
