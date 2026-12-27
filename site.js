document.querySelectorAll("[data-year]").forEach((el)=>el.textContent=new Date().getFullYear());

const form=document.querySelector("#contact-form");
if(form){
  const status=document.querySelector("#form-status");
  const submitButton=form.querySelector('button[type="submit"]');
  form.addEventListener("submit",async(event)=>{
    event.preventDefault();
    submitButton.disabled=true;
    if(status) status.textContent="Šaljemo vaš upit...";
    const fields=new FormData(form);
    const payload={
      ime_i_prezime:fields.get("name"),
      telefon_ili_email:fields.get("phone"),
      mjesto_radova:fields.get("place"),
      vrsta_radova:fields.get("type"),
      opis_projekta:fields.get("description"),
      _subject:"Novi upit s web stranice Marijanović gradnja",
      _template:"table"
    };
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),15000);
    try{
      const response=await fetch("https://formsubmit.co/ajax/mihaelbozic28@gmail.com",{
        method:"POST",
        headers:{"Content-Type":"application/json","Accept":"application/json"},
        body:JSON.stringify(payload),
        signal:controller.signal
      });
      const result=await response.json();
      if(!response.ok || result.success===false) throw new Error("Slanje nije uspjelo");
      form.reset();
      if(status) status.textContent="Upit je uspješno poslan. Javit ćemo vam se uskoro.";
    }catch(error){
      if(status) status.textContent=error.name==="AbortError"?"Slanje je isteklo. Provjerite vezu i pokušajte ponovno.":"Trenutno nije moguće poslati upit. Pokušajte ponovno ili nas nazovite.";
    }finally{
      clearTimeout(timeout);
      submitButton.disabled=false;
    }
  });
}