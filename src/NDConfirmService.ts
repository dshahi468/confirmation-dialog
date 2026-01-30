// NDConfirmService.ts
let dialogInstance: any = null;

export const ndConfirmService = {
  // This will be called automatically by the component
  setInstance(instance: any) {
    dialogInstance = instance;
  },

  async ask(
    message: string,
    okLabel = "Ok",
    cancelLabel = "Cancel",
  ): Promise<boolean> {
    if (!dialogInstance) {
      console.error(
        "NDConfirmDialog is not mounted in the DOM. Did you add <ConfirmDialog /> to your App.vue?",
      );
      return false;
    }
    return dialogInstance.ndDialogOpen(message, okLabel, cancelLabel);
  },
};
