import { Injectable } from '@nestjs/common';
import { Debtor } from '@prisma/client';
import axios from 'axios';

@Injectable()
export class TelegramService {
  private readonly botToken = process.env.TELEGRAM_BOT_TOKEN;
  private readonly appUrl = process.env.TG_APP_URL;
  private readonly apiUrl = `https://api.telegram.org/bot${this.botToken}/sendMessage`;

  async notifyDebtor(debtor: Debtor, message: string) {
    if (!this.botToken) throw new Error('TELEGRAM_BOT_TOKEN not set');
    await axios.post(this.apiUrl, {
      chat_id: debtor.userId,
      text: message,
      link_preview_options: { url: `${this.appUrl}/debtors/${debtor.id}` },
    });
  }

  async notifyDebtors(debtors: Debtor[], message: string) {
    for (const debtor of debtors) {
      await this.notifyDebtor(debtor, message);
    }
  }

  async sendMessage(telegramId: number, message: string) {
    if (!this.botToken) throw new Error('TELEGRAM_BOT_TOKEN not set');
    await axios.post(this.apiUrl, {
      chat_id: telegramId,
      text: message,
    });
  }
}
