if (/^https:\/\/docs\.google\.com\/forms\/d\/(e\/)?[\w-]+\/viewform(?:\?.*)?$/.test(FORM_URL)) {
  const url = new URL(FORM_URL);
  document.querySelector('#setup').hidden = true;
  const link = document.querySelector('#external');
  link.href = url.href;
  link.hidden = false;
  url.searchParams.set('embedded','true');
  const frame = document.querySelector('#frame');
  frame.src = url.href;
  frame.hidden = false;
}
