import { App } from "vue";
import NDConfirmDialog from "./NDConfirmDialog.vue";
import { ndConfirmService } from "./NDConfirmService";

export default {
  install(app: App) {
    app.component("ConfirmDialog", NDConfirmDialog);
  },
};

export { NDConfirmDialog, ndConfirmService };
