import AboutImage from "../../assets/image/76329_Prod_en-gb.png";

export default function AboutPage() {
  return (
    <section style={{ backgroundColor: "#ffcc00", padding: "80px 0" }}>
      <div className="container container-about">
        <div className="row align-items-center g-5">
          {/* Immagine a sinistra */}
          <div className="col-12 col-md-6 text-center">
            <img
              src={AboutImage}
              alt="Set LEGO esposto"
              className="img-fluid rounded"
              style={{ maxWidth: "350px", width: "100%" }}
            />
          </div>

          {/* Testo a destra */}
          <div className="col-12 col-md-6">
            <h2 className="fw-bold mb-4 text-dark">Chi Siamo?</h2>
            <p className="lead text-dark">
              Siamo un negozio specializzato nella vendita di set LEGO per tutte
              le età, dai classici intramontabili alle ultime novità.
            </p>
            <p className="text-dark">
              Che tu sia un collezionista esperto o un giovane sognatore, nel
              nostro store troverai sempre il mattoncino giusto per dare forma
              alla tua immaginazione.
            </p>
            <p className="text-dark">
              Collaboriamo con LEGO per offrirti prodotti originali, assistenza
              specializzata e un'esperienza d'acquisto divertente e aggiornata.
              Vieni a trovarci e scopri un mondo costruito su fantasia e
              passione!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
