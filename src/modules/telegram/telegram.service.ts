import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class TelegramService {
  private readonly botToken = process.env.TELEGRAM_BOT_TOKEN;
  private readonly appUrl = process.env.TELEGRAM_APP_URL;
  private readonly apiUrl = `https://api.telegram.org/bot${this.botToken}/sendMessage`;

  async notifyDebtor(telegramId: number, splitId: number, message: string) {
    if (!this.botToken) throw new Error('TELEGRAM_BOT_TOKEN not set');
    await axios.post(this.apiUrl, {
      chat_id: telegramId,
      text: message,
      link_preview_options: { url: `${this.appUrl}?startapp=splits_${splitId}` },
    });
  }

  async sendMessage(telegramId: number, message: string) {
    if (!this.botToken) throw new Error('TELEGRAM_BOT_TOKEN not set');
    await axios.post(this.apiUrl, {
      chat_id: telegramId,
      text: message,
    });
  }
}
