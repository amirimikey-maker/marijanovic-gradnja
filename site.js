document.querySelectorAll("[data-year]").forEach((el)=>el.textContent=new Date().getFullYear());

const form=document.querySelector("#contact-form");
if(form){
  const status=document.querySelector("#form-status");
  const submitButton=form.querySelector('button[type="submit"]');
  const photoInput=form.querySelector('input[name="attachment"]');
  const frameName="formsubmit-frame";

  form.action="https://formsubmit.co/mihaelbozic28@gmail.com";
  form.method="POST";
  form.enctype="multipart/form-data";
  form.target=frameName;

  [[" _subject","Novi upit | Marijanović gradnja"],["_template","table"]].forEach(([name,value])=>{
    const input=document.createElement("input");
    input.type="hidden";
    input.name=name.trim();
    input.value=value;
    form.appendChild(input);
  });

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
    if(status){
      status.className="form-status success";
      status.textContent="Upit je uspješno poslan. Javit ćemo vam se uskoro.";
    }

    HTMLFormElement.prototype.submit.call(form);

    setTimeout(()=>{
      form.reset();
      submitButton.disabled=false;
    },800);

    setTimeout(()=>{
      if(status) status.textContent="";
    },10000);
  });
}