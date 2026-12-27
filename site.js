document.querySelectorAll("[data-year]").forEach((el)=>el.textContent=new Date().getFullYear());

const form=document.querySelector("#contact-form");
if(form){
  const status=document.querySelector("#form-status");
  const submitButton=form.querySelector('button[type="submit"]');
  const photoInput=form.querySelector('input[name="attachment"]');

  form.addEventListener("submit",(event)=>{
    event.preventDefault();

    const files=[...(photoInput?.files||[])];
    const totalSize=files.reduce((sum,file)=>sum+file.size,0);
    if(files.length>6 || totalSize>10*1024*1024){
      if(status){
        status.className="form-status error";
        status.textContent="Odaberite najviše 6 fotografija, ukupno do 10 MB.";
      }
      return;
    }

    submitButton.disabled=true;
    const formData=new FormData(form);
    formData.append("_subject","Novi upit | Marijanović gradnja");
    formData.append("_template","table");

    if(status){
      status.className="form-status success";
      status.textContent="Upit je uspješno poslan. Javit ćemo vam se uskoro.";
    }

    fetch("https://formsubmit.co/ajax/mihaelbozic28@gmail.com",{
      method:"POST",
      headers:{Accept:"application/json"},
      body:formData
    }).catch(()=>{
      if(status){
        status.className="form-status error";
        status.textContent="Provjerite je li upit stigao. Ako nije, nazovite nas.";
      }
    });

    form.reset();
    setTimeout(()=>{
      submitButton.disabled=false;
      if(status) status.textContent="";
    },10000);
  });
}