import { TayResponse, ApiResponse, LeadData } from '../types';

/**
 * Get the API base URL for backend calls
 * Uses environment variable if set, otherwise uses relative URLs (same origin)
 */
function getApiBaseUrl(): string {
  // In production, frontend and backend are on the same Vercel domain
  // Relative URLs work fine. If you need a different backend domain,
  // set VITE_API_BASE_URL environment variable.
  // @ts-ignore
  return import.meta.env?.VITE_API_BASE_URL || '';
}

/**
 * Send a message to the Tay AI assistant
 * Frontend-only function that calls the Vercel serverless backend
 */
export async function sendMessageToTay(
  message: string,
  sessionId: string
): Promise<ApiResponse> {
  try {
    // Avoid red 404 errors in console during local development (Vite doesn't serve /api)
    // @ts-ignore
    if (import.meta.env?.DEV) {
      return handleLocalFallback(message);
    }

    const apiBaseUrl = getApiBaseUrl();
    const response = await fetch(`${apiBaseUrl}/api/tay`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message,
        sessionId,
      }),
    });

    if (!response.ok) {
      return handleLocalFallback(message);
    }

    const data: TayResponse = await response.json();
    return {
      success: true,
      data,
    };
  } catch (error) {
    return handleLocalFallback(message);
  }
}

// Local fallback logic since Vercel functions don't run in standard Vite dev
function handleLocalFallback(message: string): ApiResponse {
  const msgLower = message.toLowerCase();
  let reply = "Hello, I am Tay, the official assistant for Noble Services Inc. How may I assist you with your operations today?";
  let showLead = false;

  if (msgLower.includes("price") || msgLower.includes("cost") || msgLower.includes("quote")) {
    reply = "For specific pricing and operational quotes, please connect with our specialized engineering team.";
    showLead = true;
  } else if (msgLower.includes("services")) {
    reply = "We offer Drill & Blast Management, Explosives Supply, Contract Bidding, and Full-Scale Mining Operations across multiple environments.";
  } else if (msgLower.includes("contact") || msgLower.includes("human") || msgLower.includes("start")) {
    reply = "I'd be happy to connect you with our technical representatives. Please fill out your details.";
    showLead = true;
  } else {
    reply = "I understand. To provide the highest level of detail for this inquiry, I'll recommend speaking directly with our technical team.";
    showLead = true;
  }

  return {
    success: true,
    data: {
      message: reply,
      showLeadForm: showLead
    }
  };
}

/**
 * Submit a lead form
 * Sends data to the Vercel serverless backend /api/contact endpoint
 */
export async function submitLead(leadData: LeadData): Promise<{ success: boolean; error?: string }> {
  try {
    // Avoid red 404 errors in console during local development (Vite doesn't serve /api)
    // @ts-ignore
    if (import.meta.env?.DEV) {
      await new Promise(r => setTimeout(r, 800)); // Simulate network delay
      return { success: true };
    }

    const apiBaseUrl = getApiBaseUrl();
    const response = await fetch(`${apiBaseUrl}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: leadData.name,
        email: leadData.email,
        subject: 'Inquiry from Tay AI Assistant',
        message: leadData.message,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        error: errorData.error || 'Failed to submit inquiry.',
      };
    }

    const result = await response.json();
    return {
      success: result.success || false,
      error: result.error,
    };
  } catch (error) {
    return {
      success: false,
      error: 'Connection error. Please try again later.',
    };
  }
}

