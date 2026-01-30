<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from "vue";
import CloseSvg from "./CloseSvg.vue";
import { ndConfirmService } from "./NDConfirmService";

const alertMessage = ref<string>("Are you sure?");
const confirmButtonText = ref<string>("Yes");
const declineButtonText = ref<string>("Cancel");
const dialogRef = ref<HTMLDialogElement | null>(null);
const isOpen = ref<boolean>(false);

let resolvePromise: (value: boolean) => void;

onMounted(() => {
  ndConfirmService.setInstance({
    ndDialogOpen,
  });
});

onUnmounted(() => {
  ndConfirmService.setInstance(null);
});

const ndDialogOpen = async (
  message: string,
  confirmLabel: string,
  cancelLabel: string,
) => {
  alertMessage.value = message;
  confirmButtonText.value = confirmLabel;
  declineButtonText.value = cancelLabel;
  isOpen.value = true;
  dialogRef.value?.showModal();
  return new Promise<boolean>((resolve) => {
    nextTick(() => {
      resolvePromise = resolve;
    });
  });
};

const okButtonPressed = () => {
  isOpen.value = false;
  dialogRef.value?.close();
  resolvePromise(true);
};

const cancelButtonPressed = () => {
  isOpen.value = false;
  dialogRef.value?.close();
  if (resolvePromise) {
    resolvePromise(false);
  }
};

const handleDismiss = () => {
  dialogRef.value?.close();
  isOpen.value = false;
  resolvePromise(undefined as any);
};

defineExpose({ ndDialogOpen });
</script>
<template>
  <dialog ref="dialogRef" class="nd-confirm-modal">
    <div>
      <div>
        <div class="nd-confirm-dialog-close-container">
          <CloseSvg @close="handleDismiss" />
        </div>
        <div class="nd-confirm-dialog-message-container">
          <div>{{ alertMessage }}</div>
        </div>
        <div class="nd-confirm-dialog-button-container">
          <button @click="okButtonPressed" type="button">
            {{ confirmButtonText }}
          </button>
          <button @click="cancelButtonPressed" type="button">
            {{ declineButtonText }}
          </button>
        </div>
      </div>
    </div>
  </dialog>
</template>
<style>
.nd-confirm-modal {
  border: none;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  padding: 0px;
}

.nd-confirm-modal::backdrop {
  background: rgba(0, 0, 0, 0.8);
}

.nd-confirm-dialog-close-container {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 10px 10px 0px 10px;
}

.nd-confirm-dialog-message-container {
  padding: 10px;
  text-align: justify;
  max-width: 300px;
}

.nd-confirm-dialog-button-container {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  padding: 10px;
  gap: 10px;
  background-color: #f1f1f1;
}
.nd-confirm-dialog-button-container > button:first-child {
  cursor: pointer;
  background: #3b82f6;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
}

.nd-confirm-dialog-button-container > button:last-child {
  background: #d4d1d1;
  color: #374151;
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
}
</style>
