document.querySelectorAll("[data-year]").forEach((el)=>el.textContent=new Date().getFullYear());

const form=document.querySelector("#contact-form");
if(form){
  const status=document.querySelector("#form-status");
  const submitButton=form.querySelector('button[type="submit"]');

  form.addEventListener("submit",(event)=>{
    event.preventDefault();
    submitButton.disabled=true;

    const fields=new FormData(form);
    const payload={
      "Ime i prezime":fields.get("name"),
      "Pozivni broj":fields.get("phone_prefix"),
      "Telefon":fields.get("phone"),
      "E-pošta":fields.get("email"),
      "Mjesto radova":fields.get("place"),
      "Vrsta radova":fields.get("type"),
      "Opis projekta":fields.get("description"),
      _subject:"Novi upit | Marijanović gradnja",
      _template:"table"
    };

    if(status){
      status.className="form-status success";
      status.textContent="Upit je uspješno poslan. Javit ćemo vam se uskoro.";
    }

    fetch("https://formsubmit.co/ajax/mihaelbozic28@gmail.com",{
      method:"POST",
      headers:{"Content-Type":"application/json","Accept":"application/json"},
      body:JSON.stringify(payload)
    }).catch(()=>{
      if(status){
        status.className="form-status error";
        status.textContent="Slanje nije uspjelo. Pokušajte ponovno ili nas nazovite.";
      }
    });

    form.reset();
    setTimeout(()=>{
      submitButton.disabled=false;
      if(status) status.textContent="";
    },10000);
  });
}