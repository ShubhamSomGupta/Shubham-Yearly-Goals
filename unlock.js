const secret = new URLSearchParams(location.hash.slice(1)).get('key');
const fields = Array.from(document.querySelectorAll('.digits input'));
const statusMessage = document.querySelector('#status');
const group = document.querySelector('fieldset');
const error = document.querySelector('#error');

fields.forEach((field, index) => {
  field.addEventListener('focus', () => field.select());
  field.addEventListener('input', () => enterDigits(index, field.value));
  field.addEventListener('paste', event => {
    event.preventDefault();
    const digits = event.clipboardData.getData('text').replace(/\D/g, '');
    if (digits) enterDigits(digits.length === fields.length ? 0 : index, digits);
  });
  field.addEventListener('keydown', event => {
    if (event.key === 'Backspace' && !field.value && index > 0) {
      event.preventDefault();
      fields[index - 1].value = '';
      fields[index - 1].focus();
    }
  });
});

function enterDigits(index, value) {
  error.textContent = '';
  fields.forEach(field => field.removeAttribute('aria-invalid'));
  const digits = value.replace(/\D/g, '').slice(0, fields.length - index);
  fields[index].value = '';
  if (!digits) return;
  Array.from(digits).forEach((digit, offset) => {
    fields[index + offset].value = digit;
  });
  const pin = fields.map(field => field.value).join('');
  if (pin.length === fields.length) {
    unlock(pin);
  } else {
    (fields[index + digits.length] || fields.find(field => !field.value)).focus();
  }
}

async function unlock(pin) {
  if (!secret) {
    error.textContent = 'Open your private review link to unlock the portfolio.';
    return;
  }
  group.disabled = true;
  statusMessage.textContent = 'Unlocking…';
  try {
    const response = await fetch('./portfolio.bin');
    if (!response.ok) throw Error();
    const bytes = new Uint8Array(await response.arrayBuffer());
    const material = await crypto.subtle.importKey('raw',new TextEncoder().encode(secret+':'+pin),'PBKDF2',false,['deriveKey']);
    const key = await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:bytes.slice(0,16)},material,{name:'AES-GCM',length:256},false,['decrypt']);
    const decoded = await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(16,28)},key,bytes.slice(28));
    const {css, js} = JSON.parse(new TextDecoder().decode(decoded));
    const frame = document.createElement('iframe');
    frame.title='Annual portfolio';
    document.body.replaceChildren(frame);
    const doc=frame.contentDocument;
    doc.head.innerHTML='<meta name="viewport" content="width=device-width,initial-scale=1">';
    const style=doc.createElement('style');
    style.textContent=css; doc.head.append(style);
    const root=doc.createElement('div'); root.id='root'; doc.body.append(root);
    const script=doc.createElement('script'); script.type='module'; script.textContent=js; doc.body.append(script);
  } catch {
    error.textContent = 'Unable to unlock. Check your private link and PIN.';
    statusMessage.textContent = '';
    group.disabled = false;
    fields.forEach(field => field.setAttribute('aria-invalid', 'true'));
    fields.forEach(field => { field.value = ''; });
    fields[0].focus();
  }
}
