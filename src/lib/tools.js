import { tool } from 'ai';
import { z } from 'zod';
import fs from 'fs';
import path from 'path';
import { addLog } from './logger';
import { refundPolicy } from '../data/refundPolicy';

// Helper to read CRM data dynamically (mock DB read)
const getCrmData = () => {
  const filePath = path.join(process.cwd(), 'src', 'data', 'crm.json');
  const fileContents = fs.readFileSync(filePath, 'utf8');
  return JSON.parse(fileContents);
};

// Wrapper to log tool executions
const withLogging = (toolName, executeFn) => async (args) => {
  const startTime = Date.now();
  let result;
  let success = true;

  try {
    result = await executeFn(args);
  } catch (error) {
    result = { error: error.message };
    success = false;
  }

  const executionTime = Date.now() - startTime;

  addLog({
    tool: toolName,
    input: args,
    output: result,
    reasoning: args.reasoning || "No explicit reasoning provided.",
    executionTime,
    success,
  });

  return result;
};

export const tools = {
  getCustomer: tool({
    description: 'Fetch customer details (name, email, VIP status) by Customer ID.',
    parameters: z.object({
      customerId: z.string().describe('The ID of the customer.'),
      reasoning: z.string().describe('Explain why you are fetching customer details.'),
    }),
    execute: withLogging('getCustomer', async ({ customerId }) => {
      const db = getCrmData();
      const customer = db.find(c => c.customerId === customerId);
      if (!customer) return { error: "Customer not found." };
      return {
        customerId: customer.customerId,
        name: customer.name,
        email: customer.email,
        joinedDate: customer.joinedDate,
        vip: customer.vip,
      };
    }),
  }),

  getOrder: tool({
    description: 'Fetch specific order details for a customer.',
    parameters: z.object({
      customerId: z.string().describe('The ID of the customer.'),
      orderId: z.string().describe('The ID of the order.'),
      reasoning: z.string().describe('Explain why you need this order data.'),
    }),
    execute: withLogging('getOrder', async ({ customerId, orderId }) => {
      const db = getCrmData();
      const customer = db.find(c => c.customerId === customerId);
      if (!customer) return { error: "Customer not found." };
      
      const order = customer.orders.find(o => o.orderId === orderId);
      if (!order) return { error: "Order not found." };
      
      return order;
    }),
  }),

  getRefundHistory: tool({
    description: 'Fetch the refund history of a customer to check for duplicate refunds.',
    parameters: z.object({
      customerId: z.string().describe('The ID of the customer.'),
      reasoning: z.string().describe('Explain why you are checking refund history.'),
    }),
    execute: withLogging('getRefundHistory', async ({ customerId }) => {
      const db = getCrmData();
      const customer = db.find(c => c.customerId === customerId);
      if (!customer) return { error: "Customer not found." };
      return customer.refundHistory;
    }),
  }),

  getRefundPolicy: tool({
    description: 'Fetch the official company refund policy.',
    parameters: z.object({
      reasoning: z.string().describe('Explain why you are checking the policy.'),
    }),
    execute: withLogging('getRefundPolicy', async () => {
      return { policy: refundPolicy };
    }),
  }),

  evaluatePolicy: tool({
    description: 'Evaluate the gathered facts against the refund policy before making a final decision.',
    parameters: z.object({
      customerId: z.string().describe('The ID of the customer.'),
      orderId: z.string().describe('The ID of the order.'),
      itemId: z.string().describe('The ID of the specific item being refunded.'),
      reasoning: z.string().describe('Provide a detailed breakdown of how the facts align with the policy. Check time limits, delivery status, final sale, duplicate refunds, and VIP status.'),
    }),
    execute: withLogging('evaluatePolicy', async ({ reasoning }) => {
      // This tool simply logs the LLM's comprehensive reasoning step.
      return { status: "Evaluation logged. Proceed to approve or deny based on your reasoning." };
    }),
  }),

  approveRefund: tool({
    description: 'Approve the refund for a specific item.',
    parameters: z.object({
      customerId: z.string().describe('The ID of the customer.'),
      orderId: z.string().describe('The ID of the order.'),
      itemId: z.string().describe('The ID of the item being refunded.'),
      reasoning: z.string().describe('Final summary of why the refund is approved.'),
    }),
    execute: withLogging('approveRefund', async ({ customerId, orderId, itemId }) => {
      // In a real app, this would mutate the DB. We'll return success.
      return { 
        status: "APPROVED", 
        message: `Refund successfully processed for item \${itemId} in order \${orderId}.` 
      };
    }),
  }),

  denyRefund: tool({
    description: 'Deny the refund for a specific item.',
    parameters: z.object({
      customerId: z.string().describe('The ID of the customer.'),
      orderId: z.string().describe('The ID of the order.'),
      itemId: z.string().describe('The ID of the item being refunded.'),
      reasoning: z.string().describe('Final summary of why the refund is denied based on policy.'),
    }),
    execute: withLogging('denyRefund', async ({ customerId, orderId, itemId }) => {
      return { 
        status: "DENIED", 
        message: `Refund denied for item \${itemId} in order \${orderId}.` 
      };
    }),
  }),
};
