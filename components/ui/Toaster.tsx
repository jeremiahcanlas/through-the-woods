"use client";

import {
  Box,
  Toaster as ChakraToaster,
  Portal,
  Toast,
  createToaster,
} from "@chakra-ui/react";

// Bottom right keeps toasts clear of the demo banner and the header, which
// sit at the top. Their look lives in theme.ts (slotRecipes.toast).
export const toaster = createToaster({
  placement: "bottom-end",
  pauseOnPageIdle: true,
});

// No icon: the colored rule and the title say what kind of message it is.
export const Toaster = () => (
  <Portal>
    <ChakraToaster toaster={toaster} insetInline={{ mdDown: "4" }}>
      {(toast) => (
        <Toast.Root width={{ md: "sm" }}>
          <Box minWidth="0">
            {toast.title && <Toast.Title>{toast.title}</Toast.Title>}
            {toast.description && (
              <Toast.Description>{toast.description}</Toast.Description>
            )}
          </Box>
          {toast.closable && <Toast.CloseTrigger />}
        </Toast.Root>
      )}
    </ChakraToaster>
  </Portal>
);
