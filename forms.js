/* Info Tech X — shared form sender (Web3Forms).
   1) Go to https://web3forms.com, enter contact@infotechx.co.za, and they email you an Access Key.
   2) Paste it below in place of YOUR_WEB3FORMS_ACCESS_KEY. Until then the forms fall back to opening the visitor's email app. */
(function(){
  var KEY='YOUR_WEB3FORMS_ACCESS_KEY',MAIL='contact@infotechx.co.za';
  window.ixSend=async function(o){
    var f=o.form,note=o.note,btn=f.querySelector('button[type=submit]'),ok=o.ok||'#7ddba3',bad=o.bad||'#e07070';
    var first=(o.name||'').split(' ')[0];
    var extra=Object.keys(o.fields||{}).map(function(k){return k+': '+o.fields[k];}).join('\n');
    var text='Name: '+o.name+'\nEmail: '+o.email+(extra?'\n'+extra:'')+'\n\n'+o.message;
    if(KEY.indexOf('YOUR_')===0){
      note.style.color=ok;note.textContent='Thanks '+first+'. Opening your email app so you can send it.';
      location.href='mailto:'+MAIL+'?subject='+encodeURIComponent(o.subject)+'&body='+encodeURIComponent(text);
      f.reset();return;
    }
    var hp=f.querySelector('input[name=botcheck]');if(hp&&hp.checked)return; /* spam trap */
    if(btn)btn.disabled=true;note.style.color='';note.textContent='Sending…';
    try{
      var r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify({access_key:KEY,subject:o.subject,from_name:'Info Tech X website',name:o.name,email:o.email,message:text})});
      var j=await r.json();
      if(r.ok&&j.success){note.style.color=ok;note.textContent='Thanks '+first+', your message has been sent. We reply within one business day.';f.reset();}
      else throw new Error('send failed');
    }catch(e){
      note.style.color=bad;note.innerHTML='Sorry, that did not send. Please email <a href="mailto:'+MAIL+'">'+MAIL+'</a> or WhatsApp us.';
    }finally{if(btn)btn.disabled=false;}
  };
})();
