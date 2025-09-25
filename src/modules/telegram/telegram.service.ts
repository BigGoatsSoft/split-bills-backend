import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class TelegramService {
  private readonly botToken = process.env.TELEGRAM_BOT_TOKEN;
  private readonly apiUrl = `https://api.telegram.org/bot${this.botToken}/sendMessage`;

  async notifyDebtor(telegramId: number, message: string) {
    if (!this.botToken) throw new Error('TELEGRAM_BOT_TOKEN not set');
    await axios.post(this.apiUrl, {
      chat_id: telegramId,
      text: message,
    });
  }

  async notifyDebtors(telegramIds: number[], message: string) {
    for (const id of telegramIds) {
      await this.notifyDebtor(id, message);
    }
  }

  async testMessage(telegramId: number, message: string) {
    if (!this.botToken) throw new Error('TELEGRAM_BOT_TOKEN not set');
    await axios.post(this.apiUrl, {
      chat_id: telegramId,
      text: message,
    });
  }
}
