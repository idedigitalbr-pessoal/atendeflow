import { io, Socket } from "socket.io-client";

// --- API Configurations ---
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";
const SOCKET_BASE_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "http://localhost:3000";

// --- Types ---
export type ApiResponse<T> = {
  data: T;
  message?: string;
  statusCode: number;
};

export type PaginatedResponse<T> = {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export interface BaseEntity {
  id: string;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

// --- Entidades MySQL / NestJS ---

export interface Organization extends BaseEntity {
  name: string;
  document?: string | null;
  status: "active" | "inactive";
}

export interface User extends BaseEntity {
  name: string;
  email: string;
  passwordHash: string;
  status: "active" | "inactive";
}

export interface Role extends BaseEntity {
  name: string;
  description?: string | null;
  key: string;
}

export interface Permission extends BaseEntity {
  name: string;
  description?: string | null;
  key: string;
}

export interface RolePermission extends BaseEntity {
  roleId: string;
  permissionId: string;
}

export interface Agent extends BaseEntity {
  userId: string;
  name: string;
  status: "online" | "offline" | "busy";
  maxConcurrentChats: number;
}

export interface Department extends BaseEntity {
  name: string;
  description?: string | null;
  color?: string | null;
}

export interface Queue extends BaseEntity {
  name: string;
  description?: string | null;
  departmentId?: string | null;
  priority: number;
}

export interface WhatsAppInstance extends BaseEntity {
  name: string;
  phoneNumber?: string | null;
  status: "disconnected" | "connecting" | "connected" | "qr_ready";
  qrCode?: string | null;
  sessionName: string;
}

export interface WhatsAppContact extends BaseEntity {
  phoneNumber: string;
  name?: string | null;
  pushName?: string | null;
  profilePicUrl?: string | null;
  isGroup: boolean;
}

export interface WhatsAppGroup extends BaseEntity {
  groupId: string;
  name: string;
  description?: string | null;
  avatarUrl?: string | null;
}

export interface WhatsAppGroupParticipant extends BaseEntity {
  groupId: string;
  contactId: string;
  isAdmin: boolean;
}

export interface Conversation extends BaseEntity {
  contactId: string;
  instanceId: string;
  status: "open" | "pending" | "closed";
  lastMessageAt: string;
  departmentId?: string | null;
}

export interface ConversationAgent extends BaseEntity {
  conversationId: string;
  agentId: string;
  assignedAt: string;
}

export interface Message extends BaseEntity {
  conversationId: string;
  senderType: "contact" | "agent" | "bot" | "system";
  senderId?: string | null;
  body: string;
  type: "text" | "image" | "audio" | "video" | "document" | "location";
  status: "pending" | "sent" | "delivered" | "read" | "failed";
  messageIdExternal?: string | null;
}

export interface MessageAttachment extends BaseEntity {
  messageId: string;
  fileName: string;
  mimeType: string;
  url: string;
  size: number;
}

export interface InternalNote extends BaseEntity {
  conversationId: string;
  agentId: string;
  body: string;
}

export interface InternalMention extends BaseEntity {
  internalNoteId: string;
  mentionedAgentId: string;
  readAt?: string | null;
}

export interface Lead extends BaseEntity {
  contactId: string;
  pipelineStageId?: string | null;
  title: string;
  value?: number | null;
  status: "open" | "won" | "lost";
  temperature?: "frio" | "morno" | "quente";
}

export interface Pipeline extends BaseEntity {
  name: string;
  description?: string | null;
}

export interface PipelineStage extends BaseEntity {
  pipelineId: string;
  name: string;
  order: number;
  color?: string | null;
}

export interface LeadTask extends BaseEntity {
  leadId: string;
  title: string;
  description?: string | null;
  dueDateAt?: string | null;
  doneAt?: string | null;
  assignedAgentId?: string | null;
}

export interface LeadNote extends BaseEntity {
  leadId: string;
  agentId: string;
  body: string;
}

export interface Bot extends BaseEntity {
  name: string;
  status: "running" | "stopped";
  triggerKeyword?: string | null;
}

export interface BotFlow extends BaseEntity {
  botId: string;
  name: string;
  isActive: boolean;
}

export interface BotFlowNode extends BaseEntity {
  flowId: string;
  nodeType: "trigger" | "message" | "condition" | "action";
  configJson: string;
}

export interface AIProvider extends BaseEntity {
  name: string;
  apiKey: string;
  provider: "openai" | "google" | "anthropic";
}

export interface AIAssistant extends BaseEntity {
  name: string;
  promptSystem: string;
  providerId: string;
  modelName: string;
}

export interface Notification extends BaseEntity {
  userId: string;
  title: string;
  body: string;
  type: string;
  readAt?: string | null;
}

export interface NotificationSettings extends BaseEntity {
  userId: string;
  emailEnabled: boolean;
  pushEnabled: boolean;
  soundEnabled: boolean;
}

export interface AuditLog extends BaseEntity {
  userId: string;
  action: string;
  entityName: string;
  entityId: string;
  oldValueJson?: string | null;
  newValueJson?: string | null;
  ipAddress?: string | null;
}

export interface Settings extends BaseEntity {
  key: string;
  valueJson: string;
}

// --- Client JWT & Fetch Interceptors wrapper ---
let jwtTokenStore: string | null = null;
let refreshTokenStore: string | null = null;

export const setAuthTokens = (token: string, refreshToken: string) => {
  jwtTokenStore = token;
  refreshTokenStore = refreshToken;
  if (typeof window !== "undefined") {
    localStorage.setItem("api_token", token);
    localStorage.setItem("api_refresh_token", refreshToken);
  }
};

export const getAuthToken = (): string | null => {
  if (jwtTokenStore) return jwtTokenStore;
  if (typeof window !== "undefined") {
    jwtTokenStore = localStorage.getItem("api_token");
  }
  return jwtTokenStore;
};

// Generic Client Fetch with JWT handlers and Error Interceptors
export async function apiFetch<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  const token = getAuthToken();
  const headers = new Headers(options.headers || {});

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  headers.set("Content-Type", "application/json");

  const url = `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
  
  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    // Handle Unauthorized / Forbidden
    if (response.status === 401) {
      // Logic for Refresh Token or redirect can be placed here
      console.warn("Unauthorized API call. Attempting token refresh placeholder...");
      const refreshed = await attemptTokenRefresh();
      if (refreshed) {
        // Retry with new token
        return apiFetch<T>(endpoint, options);
      }
      throw new Error("Unauthorized: Invalid token or session expired.");
    }

    if (response.status === 403) {
      throw new Error("Forbidden: You do not have permissions to access this source.");
    }

    const json = await response.json();
    return {
      data: json.data as T,
      message: json.message,
      statusCode: response.status,
    };
  } catch (error: any) {
    console.error(`API Error calling [${url}]:`, error);
    throw error;
  }
}

// Attempt Token Refresh Placeholder
async function attemptTokenRefresh(): Promise<boolean> {
  if (!refreshTokenStore && typeof window !== "undefined") {
    refreshTokenStore = localStorage.getItem("api_refresh_token");
  }
  if (!refreshTokenStore) return false;

  try {
    const response = await fetch(`${API_BASE_URL}/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken: refreshTokenStore }),
    });

    if (response.ok) {
      const result = await response.json();
      if (result.data && result.data.token) {
        setAuthTokens(result.data.token, result.data.refreshToken || refreshTokenStore);
        return true;
      }
    }
  } catch (err) {
    console.error("Token refresh failed:", err);
  }
  return false;
}

// User Permission Checker
export function hasPermission(userPermissions: string[], requiredKey: string): boolean {
  return userPermissions.includes(requiredKey) || userPermissions.includes("admin");
}

// --- Socket.IO Manager Setup ---
let socketInstance: Socket | null = null;

export const initSocket = (token?: string): Socket => {
  const activeToken = token || getAuthToken() || "";
  
  if (!socketInstance) {
    socketInstance = io(SOCKET_BASE_URL, {
      auth: {
        token: activeToken,
      },
      autoConnect: false,
    });
  } else {
    socketInstance.auth = { token: activeToken };
  }

  return socketInstance;
};

export const getSocket = (): Socket | null => {
  return socketInstance;
};

export const disconnectSocket = () => {
  if (socketInstance) {
    socketInstance.disconnect();
    socketInstance = null;
  }
};

// Hook/Listener registration helper
export const registerSocketEvents = (
  socket: Socket,
  events: {
    onNewMessage?: (msg: Message) => void;
    onUpdateMessage?: (msg: Message) => void;
    onConversationAssigned?: (data: { conversationId: string; agentId: string }) => void;
    onConversationTransferred?: (data: { conversationId: string; departmentId: string }) => void;
    onConversationClosed?: (conversationId: string) => void;
    onConversationTyping?: (data: { conversationId: string; isTyping: boolean }) => void;
    onLeadCreated?: (lead: Lead) => void;
    onLeadUpdated?: (lead: Lead) => void;
    onBotStarted?: (botId: string) => void;
    onBotStopped?: (botId: string) => void;
    onInstanceConnected?: (instanceId: string) => void;
    onInstanceDisconnected?: (instanceId: string) => void;
    onGroupMessage?: (msg: Message) => void;
    onInternalMention?: (mention: InternalMention) => void;
    onNotificationNew?: (notification: Notification) => void;
  }
) => {
  if (events.onNewMessage) socket.on("message:new", events.onNewMessage);
  if (events.onUpdateMessage) socket.on("message:update", events.onUpdateMessage);
  if (events.onConversationAssigned) socket.on("conversation:assigned", events.onConversationAssigned);
  if (events.onConversationTransferred) socket.on("conversation:transferred", events.onConversationTransferred);
  if (events.onConversationClosed) socket.on("conversation:closed", events.onConversationClosed);
  if (events.onConversationTyping) socket.on("conversation:typing", events.onConversationTyping);
  if (events.onLeadCreated) socket.on("lead:created", events.onLeadCreated);
  if (events.onLeadUpdated) socket.on("lead:updated", events.onLeadUpdated);
  if (events.onBotStarted) socket.on("bot:started", events.onBotStarted);
  if (events.onBotStopped) socket.on("bot:stopped", events.onBotStopped);
  if (events.onInstanceConnected) socket.on("instance:connected", events.onInstanceConnected);
  if (events.onInstanceDisconnected) socket.on("instance:disconnected", events.onInstanceDisconnected);
  if (events.onGroupMessage) socket.on("group:message", events.onGroupMessage);
  if (events.onInternalMention) socket.on("internal:mention", events.onInternalMention);
  if (events.onNotificationNew) socket.on("notification:new", events.onNotificationNew);
};
