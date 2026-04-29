export const inputState = {
  left: false,
  right: false,
  jump: false,
  restart: false,
};

export const initInputHandler = () => {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a') inputState.left = true;
    if (e.key === 'ArrowRight' || e.key === 'd') inputState.right = true;
    if (e.key === ' ' || e.key === 'Spacebar') inputState.jump = true;
    if (e.key === 'r' || e.key === 'R') inputState.restart = true;
  });

  document.addEventListener('keyup', (e) => {
    if (e.key === 'ArrowLeft' || e.key === 'a') inputState.left = false;
    if (e.key === 'ArrowRight' || e.key === 'd') inputState.right = false;
    if (e.key === ' ' || e.key === 'Spacebar') inputState.jump = false;
    if (e.key === 'r' || e.key === 'R') inputState.restart = false;
  });
};
