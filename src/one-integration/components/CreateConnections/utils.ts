export const dispatchKeBoardEvent = (keyCode: number, eventType = 'keydown') => {
  const event = new KeyboardEvent(eventType, {
    key: String.fromCharCode(keyCode).toLowerCase(),
    code: 'Key' + String.fromCharCode(keyCode).toUpperCase(),
    keyCode: keyCode,
    which: keyCode,
    ctrlKey: true,
  });

  document.dispatchEvent(event);
};
