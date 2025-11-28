import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, message } = body

    // Проверка обязательных полей
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Заполните все обязательные поля" }, { status: 400 })
    }

    // Telegram Bot Token и Chat ID (добавьте их в переменные окружения)
    const botToken = "8216521638:AAH5TU5V4DtkmqF0QXdxuk57MgO-K1oAT30"
    const chatId = "-4939301429"

    if (!botToken || !chatId) {
      console.error("Missing Telegram credentials")
      return NextResponse.json({ error: "Конфигурация сервера не завершена" }, { status: 500 })
    }

    // Формирование сообщения для Telegram
    const telegramMessage = `
🔔 <b>Новое сообщение с формы обратной связи</b>

👤 <b>Имя:</b> ${name}
📧 <b>Email:</b> ${email}
${phone ? `📱 <b>Телефон:</b> ${phone}\n` : ""}
💬 <b>Сообщение:</b>
${message}

⏰ <b>Время:</b> ${new Date().toLocaleString("ru-RU")}
    `.trim()

    // Отправка сообщения в Telegram
    const telegramApiUrl = `https://api.telegram.org/bot${botToken}/sendMessage`

    const response = await fetch(telegramApiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: telegramMessage,
        parse_mode: "HTML",
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      console.error("Telegram API error:", data)
      return NextResponse.json({ error: "Ошибка отправки в Telegram" }, { status: 500 })
    }

    return NextResponse.json({ success: true, message: "Сообщение отправлено" })
  } catch (error) {
    console.error("Error sending to Telegram:", error)
    return NextResponse.json({ error: "Внутренняя ошибка сервера" }, { status: 500 })
  }
}
