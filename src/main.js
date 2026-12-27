import './style.css'

document.querySelector('#app').innerHTML = `
  <header class="nav">
    <a class="logo" href="#">
      <span class="logo-mark">M</span>
      Marijanović gradnja
    </a>

    <nav>
      <a href="#usluge">Usluge</a>
      <a href="#o-nama">O nama</a>
      <a href="#kontakt">Kontakt</a>
    </nav>

    <a class="nav-button" href="#kontakt">Zatražite ponudu</a>
  </header>

  <main>
    <section class="hero">
      <div class="hero-content">
        <p class="eyebrow">Fasade · Strmec i okolica</p>
        <h1>Kuća koja traje počinje dobrom fasadom.</h1>
        <p class="hero-text">
          Izvodimo fasaderske radove s preciznošću, kvalitetnim materijalima
          i osjećajem za detalj.
        </p>

        <div class="actions">
          <a class="button" href="#kontakt">Besplatna procjena</a>
          <a class="text-link" href="#usluge">Pogledajte usluge</a>
        </div>
      </div>

      <div class="hero-image"></div>
    </section>

    <section class="intro" id="usluge">
      <p class="eyebrow">Naše usluge</p>
      <h2>Fasada koja radi za vaš dom.</h2>

      <div class="services">
        <article>
          <span>01</span>
          <h3>Izrada fasada</h3>
          <p>Kompletna izvedba fasadnih sustava za novogradnju i obnovu.</p>
        </article>

        <article>
          <span>02</span>
          <h3>Sanacija pročelja</h3>
          <p>Obnavljamo dotrajale fasade i rješavamo toplinske gubitke.</p>
        </article>

        <article>
          <span>03</span>
          <h3>Završni radovi</h3>
          <p>Špalete, sokl, dekorativne tehnike i završni detalji.</p>
        </article>
      </div>
    </section>

    <section class="contact" id="kontakt">
      <div>
        <p class="eyebrow">Kontakt</p>
        <h2>Vrijeme je za novu fasadu?</h2>
        <p>Pošaljite nam informacije o objektu i fotografiju. Javit ćemo vam se s povratnim informacijama.</p>
      </div>

      <div class="contact-card">
        <strong>+385 97 707 2839</strong>
        <span>Ulica Platana 40, 10434 Strmec</span>
        <a class="button" href="tel:+385977072839">Nazovite nas</a>

        <form class="contact-form" method="POST" action="https://formsubmit.co/mihaelbozic28@gmail.com" enctype="multipart/form-data">
          <input type="hidden" name="_subject" value="Novi upit za Marijanović gradnju">
          <input type="hidden" name="_template" value="table">
          <input type="hidden" name="_captcha" value="false">

          <input required name="ime" placeholder="Ime i prezime">
          <input required name="telefon" type="tel" placeholder="Telefon">
          <input name="email" type="email" placeholder="E-mail">
          <textarea name="opis" placeholder="Kratko opišite projekt"></textarea>

          <label class="file-label">
            <strong>Dodajte fotografiju objekta</strong>
            <span>JPG, PNG ili WEBP · najviše 10 MB</span>
            <input id="photo" name="attachment" type="file" accept="image/jpeg,image/png,image/webp">
          </label>
          <p class="file-name" id="file-name">Fotografija nije odabrana</p>

          <button class="button" type="submit">Pošaljite upit</button>
          <small>Fotografija će stići kao privitak uz e-mail.</small>
        </form>
      </div>
    </section>
  </main>
`

const photoInput = document.querySelector('#photo')
const fileName = document.querySelector('#file-name')

photoInput.addEventListener('change', () => {
  const file = photoInput.files[0]

  if (!file) {
    fileName.textContent = 'Fotografija nije odabrana'
    return
  }

  if (file.size > 10 * 1024 * 1024) {
    photoInput.value = ''
    fileName.textContent = 'Fotografija je veća od 10 MB'
    return
  }

  fileName.textContent = file.name
})
