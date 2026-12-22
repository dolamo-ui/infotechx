/* Info Tech X: shared form sender (Make.com webhook). */
(function(){
  var HOOK='https://hook.eu1.make.com/14ai4r13rbw1hownp7hs4407n225761a',MAIL='contact@infotechx.co.za';
  window.ixSend=async function(o){
    var f=o.form,note=o.note,btn=f.querySelector('button[type=submit]'),ok=o.ok||'#7ddba3',bad=o.bad||'#e07070';
    var hp=f.querySelector('input[name=botcheck]');if(hp&&hp.checked)return; /* spam trap */
    var x=o.fields||{};
    var data=new URLSearchParams({
      form:f.id==='pform'?'Partnership':f.id==='brief'?'Contact page':'Home page',
      subject:o.subject,name:o.name,email:o.email,
      business:x.Business||x.Organisation||'-',
      interest:x.Need||x.Type||'Not specified',
      message:o.message,
      submitted_at:new Date().toISOString()
    });
    if(btn)btn.disabled=true;note.style.color='';note.textContent='Sending…';
    try{
      var r=await fetch(HOOK,{method:'POST',body:data});
      if(!r.ok)throw new Error('send failed');
      note.style.color=ok;note.textContent='Thanks '+o.name.split(' ')[0]+', your message has been sent. We reply within one business day.';f.reset();
    }catch(e){
      note.style.color=bad;note.innerHTML='Sorry, that did not send. Please email <a href="mailto:'+MAIL+'">'+MAIL+'</a> or WhatsApp us.';
    }finally{if(btn)btn.disabled=false;}
  };
})();
