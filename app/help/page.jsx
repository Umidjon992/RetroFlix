import { ChevronDown, CircleHelp } from "lucide-react"
import InfoPage, { ContactLinks, InfoSection } from "@/components/InfoPage"

export const metadata = {
  title: "Помощь и поддержка",
  description: "Ответы на часто задаваемые вопросы о RetroFlix",
}

const faq = [
  {
    question: "Как активировать подписку?",
    answer:
      "Перейдите на страницу подписок и введите промокод в специальное поле. Доступные промокоды: BASIC2025, MEDIUM2025, PRO2025.",
  },
  {
    question: "Как добавить фильм в избранное?",
    answer:
      "Нажмите на сердечко в правом верхнем углу карточки фильма или на кнопку «В избранное» на странице фильма. Фильм сразу появится в разделе «Избранное».",
  },
  {
    question: "Почему не воспроизводится трейлер?",
    answer:
      "Фильмы с отметкой PRO доступны на подписках Medium, Pro и Ultra. Если видео не запускается в окне просмотра, откройте его по ссылке «Открыть на YouTube» под плеером.",
  },
  {
    question: "Как изменить тему оформления?",
    answer:
      "Нажмите на кнопку с солнцем или луной в правом верхнем углу сайта. Доступны светлая и тёмная темы, выбор запоминается.",
  },
  {
    question: "Что делать, если фильм не загружается?",
    answer:
      "Проверьте подключение к интернету и обновите страницу. Если проблема сохраняется, обратитесь в техподдержку.",
  },
  {
    question: "Как отменить подписку?",
    answer:
      "В данный момент все подписки активируются промокодами и не требуют отмены. Подписка действует до конца периода.",
  },
]

export default function HelpPage() {
  return (
    <InfoPage icon={CircleHelp} title="Помощь и поддержка" subtitle="Ответы на часто задаваемые вопросы">
      <section aria-labelledby="faq-title">
        <h2 id="faq-title" className="mb-4 text-2xl">
          Часто задаваемые вопросы
        </h2>
        <div className="space-y-3">
          {faq.map(({ question, answer }) => (
            <details
              key={question}
              className="group rounded-2xl border border-border bg-card transition-colors open:border-primary/50"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl p-5 font-semibold [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180 group-open:text-primary"
                  aria-hidden="true"
                />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <InfoSection title="Нужна дополнительная помощь?">
        <p>Если вы не нашли ответ на свой вопрос, свяжитесь с нашей службой поддержки.</p>
        <ContactLinks email="support@retroflix.com" />
      </InfoSection>
    </InfoPage>
  )
}
