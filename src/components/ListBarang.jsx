import { useCallback } from "react";
import "../css/listbarang.css";

const ListBarang = () => {
  // Soft ripple for buttons
  const onButtonClick = useCallback((e) => {
    const btn = e.currentTarget;
    const r = btn.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * 100;
    const y = ((e.clientY - r.top) / r.height) * 100;
    btn.style.setProperty("--x", `${x}%`);
    btn.style.setProperty("--y", `${y}%`);
    btn.classList.remove("is-rippling");
    void btn.offsetWidth; // restart
    btn.classList.add("is-rippling");
    setTimeout(() => btn.classList.remove("is-rippling"), 380);
  }, []);

  return (
    <div className="container" id="makan">
    

      <section className="main">
        <img src="nasgor.png" alt="Nasi Goreng" className="main-img" />

        <div className="info">
          <h1>Nasi Goreng</h1>
          <span className="badge">FAVORITE</span>
          <p className="price">Rp 7.000</p>
        </div>
      </section>

      <section className="cards" aria-label="Daftar menu lainnya">
        <div className="card">
          <img src="spaghetti.jpg" alt="Spageti" />
          <div className="text">
            <p>Spageti</p>
            <p className="small">Rp10.000</p>
          </div>
          <button onClick={onButtonClick}>Tambahkan</button>
        </div>

        <div className="card">
          <img src="mieayam.jpg" alt="Mi Ayam" />
          <div className="text">
            <p>Mi Ayam</p>
            <p className="small">Rp12.000</p>
          </div>
          <button onClick={onButtonClick}>Tambahkan</button>
        </div>

        <div className="card">
          <img src="kwetiaiu.jpg" alt="Kwetiau" />
          <div className="text">
            <p>Kwetiau</p>
            <p className="small">Rp10.000</p>
          </div>
          <button onClick={onButtonClick}>Tambahkan</button>
        </div>

        <div className="card">
          <img src="ketoprak.png" alt="Ketoprak" />
          <div className="text">
            <p>Ketoprak</p>
            <p className="small">Rp12.000</p>
          </div>
          <button onClick={onButtonClick}>Tambahkan</button>
        </div>
      </section>
    </div>
  );
};

export default ListBarang;
