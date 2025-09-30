import React from "react";
import "../css/contact.css";

export default function ContactSection() {
  return (
    <section className="contact-wrap" aria-labelledby="kontak-title" id="contact">
      <div className="contact-bg" aria-hidden="true" />
      <div className="contact-inner">
        <h2 id="kontak-title" className="contact-title">
          Ingin menanyakan sesuatu? , Atau ingin memberikan saran?
        </h2>
        <p className="contact-subtitle">Kontak kami dibawah sini!</p>

        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="grid-2">
            <div className="field">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                type="email"
                placeholder="Masukan email anda"
                required
              />
            </div>

            <div className="field">
              <label htmlFor="nama">Nama</label>
              <input
                id="nama"
                type="text"
                placeholder="Masukan nama anda"
                required
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="pesan" className="sr-only">
              Pesan
            </label>
            <textarea
              id="pesan"
              rows={6}
              placeholder="Masukan email anda"
            />
          </div>

          <button type="submit" className="btn-primary">
            Kirim
          </button>
        </form>
      </div>
    </section>
  );
}
