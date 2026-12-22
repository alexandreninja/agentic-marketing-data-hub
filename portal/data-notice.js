// Each document owns its notice. Filters and layout changes never remount it.
(() => {
  const dialog = document.querySelector('dialog.data-notice');
  const title = dialog.querySelector('.notice-title');
  let origin;
  function open(trigger) {
    if (dialog.open) return;
    origin = trigger;
    dialog.dataset.state = 'open';
    dialog.showModal();
    dialog.scrollTop = 0;
    title.focus({preventScroll:true});
  }
  function dismiss(event) {
    event.preventDefault();
    if (dialog.dataset.state === 'closed') return;
    dialog.dataset.state = 'closed';
    const finish = () => {
      dialog.close();
      origin?.focus({preventScroll:true});
    };
    const animation = dialog.getAnimations().find(a => a.animationName === 'notice-out');
    if (!animation) return finish();
    const timer = setTimeout(finish, 350);
    const complete = () => {
      clearTimeout(timer);
      if (dialog.open && dialog.dataset.state === 'closed') finish();
    };
    animation.finished.then(complete,complete);
  }
  dialog.addEventListener('cancel',dismiss);
  dialog.addEventListener('keydown',event=>{
    if (event.key === 'Escape') event.stopPropagation();
    if (event.key !== 'Tab') return;
    // Keep Tab inside the notice even when the dashboard is in a frame.
    const [confirm,close] = dialog.querySelectorAll('button');
    if (event.shiftKey && event.target !== close) {
      event.preventDefault();
      close.focus();
    } else if (!event.shiftKey && event.target === close) {
      event.preventDefault();
      confirm.focus();
    }
  });
  for (const button of dialog.querySelectorAll('button')) button.addEventListener('click',dismiss);
  for (const button of document.querySelectorAll('[data-open-notice]')) {
    button.addEventListener('click',()=>open(button));
  }
  open(document.querySelector('#enter') || document.querySelector('.data-tag'));
})();
