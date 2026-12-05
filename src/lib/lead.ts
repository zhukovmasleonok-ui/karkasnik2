/**
 * Отправка заявок с сайта.
 *
 * Сайт статический (output: "export", GitHub Pages), сервера нет — поэтому
 * заявка уходит напрямую из браузера во внешние сервисы. Каналов два, они
 * работают независимо:
 *
 *   1. Почта (Web3Forms) — письмо на ящик, указанный при регистрации ключа.
 *   2. Telegram (Bot API) — сообщение в чат/канал, без почтовых фильтров.
 *
 * Достаточно настроить хотя бы один. Если настроены оба — заявка дублируется,
 * и теряется только при отказе сразу двух каналов.
 *
 * ── Почта: ────────────────────────────────────────────────────────────────
 *   1. https://web3forms.com → ввести e-mail → на почту придёт Access Key.
 *   2. В .env.local: NEXT_PUBLIC_WEB3FORMS_KEY=ключ
 *   3. Перезапустить `npm run dev` / `npm run build`.
 *   ВАЖНО: mail.ru и yandex.ru часто режут письма от Web3Forms (Amazon SES).
 *   Для почты надёжнее ящик на Gmail или на своём домене.
 *
 * ── Telegram: ─────────────────────────────────────────────────────────────
 *   1. В Telegram написать @BotFather → /newbot → имя → получить токен вида
 *      8123456789:AAH...  (это токен бота).
 *   2. Написать своему боту любое сообщение (иначе он не сможет вам писать).
 *   3. Узнать chat_id: открыть в браузере
 *      https://api.telegram.org/bot<ТОКЕН>/getUpdates
 *      и взять число из "chat":{"id":...}
 *   4. В .env.local:
 *        NEXT_PUBLIC_TELEGRAM_BOT_TOKEN=токен
 *        NEXT_PUBLIC_TELEGRAM_CHAT_ID=число
 *
 *   Для GitHub Pages добавить те же значения секретами:
 *   WEB3FORMS_KEY, TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID.
 *
 * ── О безопасности ключей ─────────────────────────────────────────────────
 *   Оба значения видны в коде страницы (сайт статический). Ключ Web3Forms
 *   безвреден: он только привязывает форму к ящику. Токен бота даёт доступ к
 *   боту — поэтому заведите ОТДЕЛЬНОГО бота только для заявок и не используйте
 *   его ни для чего ещё. Сменить токен можно в @BotFather (/revoke).
 */

const ACCESS_KEY = (process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '').trim();
const TG_TOKEN = (process.env.NEXT_PUBLIC_TELEGRAM_BOT_TOKEN ?? '').trim();
const TG_CHAT_ID = (process.env.NEXT_PUBLIC_TELEGRAM_CHAT_ID ?? '').trim();

export const LEAD_FORM_ENDPOINT = 'https://api.web3forms.com/submit';

export type LeadType = 'consult' | 'callback' | 'quiz' | 'tour' | 'contact' | 'mortgage';

export type LeadPayload = {
  type: LeadType;
  /** Откуда пришла заявка: страница/блок, чтобы понимать источник. */
  source: string;
  name: string;
  phone: string;
  email?: string;
  message?: string;
  /** Доп. поля квиза и прочие уточнения — попадут в письмо отдельными строками. */
  extra?: Record<string, string | null | undefined>;
  consent: boolean;
};

const TYPE_LABELS: Record<LeadType, string> = {
  consult: 'Консультация',
  callback: 'Обратный звонок',
  quiz: 'Подбор дома (квиз)',
  tour: 'Экскурсия / тур',
  contact: 'Сообщение с контактов',
  mortgage: 'Ипотека',
};

/** Настроена ли отправка почтой: задан ли ключ Web3Forms при сборке. */
export function isLeadFormConfigured(): boolean {
  return ACCESS_KEY.length > 0;
}

/** Настроена ли отправка в Telegram: заданы ли токен бота и chat_id. */
export function isTelegramConfigured(): boolean {
  return TG_TOKEN.length > 0 && TG_CHAT_ID.length > 0;
}

/** Есть ли вообще хоть один рабочий канал. */
export function isAnyChannelConfigured(): boolean {
  return isLeadFormConfigured() || isTelegramConfigured();
}

/** Собирает поля заявки в упорядоченный список «подпись → значение». */
function collectFields(payload: LeadPayload): Array<[string, string]> {
  const fields: Array<[string, string]> = [
    ['Тип заявки', TYPE_LABELS[payload.type]],
    ['Имя', payload.name],
    ['Телефон', payload.phone],
    ['E-mail', payload.email || 'не указан'],
    ['Комментарий', payload.message || '—'],
  ];

  for (const [key, value] of Object.entries(payload.extra ?? {})) {
    if (value) fields.push([key, value]);
  }

  fields.push(
    ['Источник', payload.source],
    ['Согласие на обработку данных', payload.consent ? 'да' : 'нет'],
    ['Страница', typeof window !== 'undefined' ? window.location.href : ''],
    ['Дата и время', new Date().toLocaleString('ru-RU')]
  );

  return fields;
}

async function sendViaWeb3Forms(fields: Array<[string, string]>): Promise<void> {
  if (!ACCESS_KEY) throw new Error('LEAD_FORM_NOT_CONFIGURED');

  const body: Record<string, string> = {
    access_key: ACCESS_KEY,
    // Имя и тема письма настраиваются в кабинете Web3Forms (бесплатный тариф).
    botcheck: '',
  };
  for (const [label, value] of fields) body[label] = value;

  const res = await fetch(LEAD_FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(body),
  });

  const data = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
  if (!res.ok || !data?.success) {
    console.error('[lead] Web3Forms отклонил заявку:', res.status, data?.message ?? '');
    throw new Error(data?.message || 'LEAD_SEND_FAILED');
  }
}

async function sendViaTelegram(fields: Array<[string, string]>): Promise<void> {
  if (!isTelegramConfigured()) throw new Error('TELEGRAM_NOT_CONFIGURED');

  // HTML-разметка не используется: текст уходит как есть, без риска сломать
  // сообщение символами < > & из комментария клиента.
  const text = ['🔔 Новая заявка с сайта', '', ...fields.map(([k, v]) => `${k}: ${v || '—'}`)].join('\n');

  const res = await fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: TG_CHAT_ID,
      text,
      disable_web_page_preview: true,
    }),
  });

  const data = (await res.json().catch(() => null)) as { ok?: boolean; description?: string } | null;
  if (!res.ok || !data?.ok) {
    console.error('[lead] Telegram отклонил сообщение:', res.status, data?.description ?? '');
    throw new Error(data?.description || 'TELEGRAM_SEND_FAILED');
  }
}

/**
 * Отправляет заявку во все настроенные каналы. Успех — если сработал хотя бы
 * один. Если не сработал ни один (или ни один не настроен) — бросает ошибку,
 * и форма показывает пользователю «Позвоните нам».
 */
export async function sendLead(payload: LeadPayload): Promise<void> {
  if (!isAnyChannelConfigured()) {
    console.warn(
      '[lead] Отправка не настроена. Добавьте в .env.local NEXT_PUBLIC_WEB3FORMS_KEY ' +
        'и/или NEXT_PUBLIC_TELEGRAM_BOT_TOKEN + NEXT_PUBLIC_TELEGRAM_CHAT_ID. ' +
        'Инструкция — в src/lib/lead.ts.'
    );
    throw new Error('LEAD_FORM_NOT_CONFIGURED');
  }

  const fields = collectFields(payload);

  const channels: Array<Promise<void>> = [];
  if (isLeadFormConfigured()) channels.push(sendViaWeb3Forms(fields));
  if (isTelegramConfigured()) channels.push(sendViaTelegram(fields));

  const results = await Promise.allSettled(channels);
  const delivered = results.filter((r) => r.status === 'fulfilled').length;

  if (delivered === 0) {
    console.error('[lead] Ни один канал не принял заявку:', results);
    throw new Error('LEAD_SEND_FAILED');
  }
}