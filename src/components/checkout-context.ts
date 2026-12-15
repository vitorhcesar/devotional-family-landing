import { createContext, useContext } from "react";

export type CheckoutController = {
  isOpen: boolean;
  mobile: boolean;
  session: number;
  open: () => void;
  close: () => void;
};

export const CheckoutContext = createContext<CheckoutController | null>(null);

export function useCheckout(): CheckoutController | null {
  return useContext(CheckoutContext);
}
