import "../css/nyeh.css";
import Marquee from "react-fast-marquee";

function Nyeh() {
  return (
    <div className="bgj" id="about">
      <div className="marquee-container">
        <Marquee pauseOnHover={true}>
          <div className="cardd">
            <h3>Fahmi</h3>
            <p>
              "Tempat bersih, nyaman, makanan fresh. Sambalnya juara, harganya
              juga masuk akal"
            </p>
            <div className="stars">★★★★★</div>
          </div>
          <div className="cardd">
            <h3>Bambang</h3>
            <p>
              "Rasa nendang, bumbu pas, porsi mantap. Pelayanan cepat dan
              ramah—wajib balik lagi!"
            </p>
            <div className="stars">★★★★★</div>
          </div>
          <div className="cardd">
            <h3>Onana</h3>
            <p>
              "Datang rame tetap cepat disajikan. Gurih-pedasnya pas, cocok buat
              keluarga"
            </p>
            <div className="stars">★★★★★</div>
          </div>
          <div className="cardd">
            <h3>Hariz</h3>
            <p>
              "Value for money! Staff helpful, menu variatif, semua yang dicoba
              enak tanpa gagal"
            </p>
            <div className="stars">★★★★★</div>
          </div>
          <div className="cardd">
            <h3>Sara</h3>
            <p>
              "Suasananya cozy, makanan enak, cocok buat nongkrong sama temen"
            </p>
            <div className="stars">★★★★★</div>
          </div>
          <div className="cardd">
            <h3>Danu</h3>
            <p>
              "Pelayanan ramah, menu lengkap, semua favorit keluarga ada di
              sini"
            </p>
            <div className="stars">★★★★★</div>
          </div>

          <div className="cardd">
            <h3>Fahmi</h3>
            <p>
              "Tempat bersih, nyaman, makanan fresh. Sambalnya juara, harganya
              juga masuk akal"
            </p>
            <div className="stars">★★★★★</div>
          </div>
          <div className="cardd">
            <h3>Bambang</h3>
            <p>
              "Rasa nendang, bumbu pas, porsi mantap. Pelayanan cepat dan
              ramah—wajib balik lagi!"
            </p>
            <div className="stars">★★★★★</div>
          </div>
          <div className="cardd">
            <h3>Onana</h3>
            <p>
              "Datang rame tetap cepat disajikan. Gurih-pedasnya pas, cocok buat
              keluarga"
            </p>
            <div className="stars">★★★★★</div>
          </div>
          <div className="cardd">
            <h3>Hariz</h3>
            <p>
              "Value for money! Staff helpful, menu variatif, semua yang dicoba
              enak tanpa gagal"
            </p>
            <div className="stars">★★★★★</div>
          </div>
        </Marquee>
      </div>

      <article className="overview">
        <div className="koki">
          <img src="image 4.png" alt="koki 1" />
          <img src="image 5.png" alt="koki 2" />
          <img src="image 6.png" alt="koki 3" />
          <img src="image 7.png" alt="koki 4" />
        </div>
        <div className="paragKoki">
          <p>
            RungJa adalah restoran rumahan-modern yang menyajikan masakan
            Nusantara dengan sentuhan kreatif. Kami percaya pada tiga hal: rasa
            yang jujur, bahan segar, dan pelayanan hangat. Dari dapur terbuka
            kami, tiap hidangan dimasak pesanan—aroma wajan, bumbu yang kaya,
            dan plating rapi jadi ciri khas RungJa. Cocok untuk makan keluarga,
            temu teman, atau santai sambil ngopi.
          </p>
        </div>
      </article>
    </div>
  );
}

export default Nyeh;
