"use server";

import * as rentalService from "../services/rental.service";

/**
 * Standard HTTP JSON Response Type matching Next.js functional requirements.
 * WHY: Next.js Server Components require sanitized plain objects to cross the network boundary.
 */
export type ActionResponse<T> = {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
};

/**
 * Server Action: Process the initial order checkout phase.
 * 
 * WHY: Operates as an Error Boundary & Network Interface for Next.js App Router forms.
 * Catches lower-level business rule exceptions or Race condition errors and wraps them
 * into standardized UI responses.
 */
export async function createCheckoutAction(
  payload: rentalService.CheckoutPayload
): Promise<ActionResponse<unknown>> {
  try {
    const transactionRecord = await rentalService.checkoutRental(payload);
    
    return {
      success: true,
      data: transactionRecord,
      message: "Order has been processed successfully. Waiting for Escrow Payment.",
    };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Failed to initialize rent cycle.";
    // Audit Logging can be inserted here (Winston / Pino)
    return {
      success: false,
      error: "BusinessLogicException",
      message: message,
    };
  }
}

/**
 * Server Action: Finalize liquidation arithmetic for an existing active invoice.
 * 
 * WHY: Processes hardware scanners input from the physical store, executes liquidation algorithms,
 * and passes the result back for payment completion flows.
 */
export async function processCheckinAction(
  payload: rentalService.CheckinPayload
): Promise<ActionResponse<unknown>> {
  try {
    const liquidationResult = await rentalService.checkinAndCalculateSettlement(payload);

    return {
      success: true,
      data: liquidationResult,
      message: "Checkin settlement matrix computed successfully.",
    };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Cannot compute settlement fees. Rollback executed.";
    return {
      success: false,
      error: "LiquidationFault",
      message: message,
    };
  }
}
