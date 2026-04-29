export const inputState = {
  left: false,
  right: false,
  jump: false,
};

export const initInputHandler = () => {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a') inputState.left = true;
    if (e.key === 'ArrowRight' || e.key === 'd') inputState.right = true;
    if (e.key === ' ') inputState.jump = true;
  });

  document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a') inputState.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd') inputState.right = false;
    if (e.key === ' ') inputState.jump = false;
  });
};
