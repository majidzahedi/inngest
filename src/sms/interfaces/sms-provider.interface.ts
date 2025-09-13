export interface SendSmsRequest {
  phoneNumber: string;
  content: string;
  credentials: {
    apiKey: string;
  };
}

export interface SendSmsResponse {
  success: boolean;
  messageId?: string;
  error?: string;
}

export interface ISmsProvider {
  sendSms(request: SendSmsRequest): Promise<SendSmsResponse>;
  validateCredentials(credentials: { apiKey: string }): boolean;
}