document.querySelectorAll("[data-year]").forEach((el)=>el.textContent=new Date().getFullYear());

const form=document.querySelector("#contact-form");
if(form){
  const status=document.querySelector("#form-status");
  const submitButton=form.querySelector('button[type="submit"]');
  form.addEventListener("submit",(event)=>{
    event.preventDefault();
    submitButton.disabled=true;
    if(status){
      status.className="form-status success";
      status.textContent="Upit je uspješno poslan. Javit ćemo vam se uskoro.";
    }

    const fields=new FormData(form);
    const payload={
      "Ime i prezime":fields.get("name"),
      "Telefon ili e-pošta":fields.get("phone"),
      "Mjesto radova":fields.get("place"),
      "Vrsta radova":fields.get("type"),
      "Opis projekta":fields.get("description"),
      _subject:"Novi upit | Marijanović gradnja",
      _template:"table"
    };

    fetch("https://formsubmit.co/ajax/mihaelbozic28@gmail.com",{
      method:"POST",
      headers:{"Content-Type":"application/json","Accept":"application/json"},
      body:JSON.stringify(payload),
      keepalive:true
    }).catch(()=>{
      if(status){
        status.className="form-status error";
        status.textContent="Provjerite je li upit stigao. Ako nije, nazovite nas.";
      }
    });

    form.reset();
    setTimeout(()=>{submitButton.disabled=false;},1200);
  });
}