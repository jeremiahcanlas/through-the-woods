"use client";

import { ChakraProvider } from "@chakra-ui/react";
import type { ReactNode } from "react";

import { system } from "@/theme";
import { EmotionRegistry } from "./EmotionRegistry";
import { Toaster } from "./Toaster";

export const Provider = ({ children }: { children: ReactNode }) => (
  <EmotionRegistry>
    <ChakraProvider value={system}>
      {children}
      <Toaster />
    </ChakraProvider>
  </EmotionRegistry>
);
