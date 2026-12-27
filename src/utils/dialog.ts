export function bindDialogBackdropClose(
  dialog: HTMLDialogElement,
  onBackdrop: () => void,
  signal?: AbortSignal
) {
  let pointerStartedOnDialog = false

  dialog.addEventListener(
    'pointerdown',
    (event) => {
      pointerStartedOnDialog = event.target === dialog
    },
    { signal }
  )
  dialog.addEventListener(
    'click',
    (event) => {
      if (pointerStartedOnDialog && event.target === dialog) {
        onBackdrop()
      }
    },
    { signal }
  )
}
