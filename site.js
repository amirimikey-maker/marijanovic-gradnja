document.querySelectorAll("[data-year]").forEach((el)=>el.textContent=new Date().getFullYear());

const form=document.querySelector("#contact-form");
if(form){
  const status=document.querySelector("#form-status");
  const submitButton=form.querySelector('button[type="submit"]');
  form.addEventListener("submit",async(event)=>{
    event.preventDefault();
    submitButton.disabled=true;
    if(status) status.textContent="Šaljemo vaš upit...";
    const formData=new FormData(form);
    formData.append("_subject","Novi upit s web stranice Marijanović gradnja");
    formData.append("_template","table");
    try{
      const response=await fetch("https://formsubmit.co/ajax/mihaelbozic28@gmail.com",{
        method:"POST",
        headers:{Accept:"application/json"},
        body:formData
      });
      const result=await response.json();
      if(!response.ok || result.success===false) throw new Error("Slanje nije uspjelo");
      form.reset();
      if(status) status.textContent="Upit je uspješno poslan. Javit ćemo vam se uskoro.";
    }catch(error){
      if(status) status.textContent="Trenutno nije moguće poslati upit. Pokušajte ponovno ili nas nazovite.";
    }finally{
      submitButton.disabled=false;
    }
  });
}