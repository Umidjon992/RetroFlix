import { FileText } from "lucide-react"
import InfoPage, { ContactLinks, InfoList, InfoSection } from "@/components/InfoPage"

export const metadata = {
  title: "Условия использования",
  description: "Правила использования сервиса RetroFlix",
}

const plans = [
  { key: "basic", name: "Basic (Бесплатно)", text: "Доступ к трейлерам и базовому каталогу" },
  { key: "medium", name: "Medium (299 ₽/мес)", text: "Просмотр фильмов в HD качестве" },
  { key: "pro", name: "Pro (499 ₽/мес)", text: "4K качество и эксклюзивный контент" },
  { key: "ultra", name: "Ultra (999 ₽/мес)", text: "Максимальные возможности и VIP поддержка" },
]

export default function TermsPage() {
  return (
    <InfoPage icon={FileText} title="Условия использования" subtitle="Последнее обновление: 1 января 2025 года">
      <InfoSection title="1. Принятие условий">
        <p>
          Используя сервис RetroFlix, вы соглашаетесь с данными условиями использования. Если вы не согласны с
          какими-либо условиями, пожалуйста, не используйте наш сервис.
        </p>
      </InfoSection>

      <InfoSection title="2. Описание сервиса">
        <p>
          RetroFlix предоставляет доступ к коллекции классических фильмов, сериалов и мультфильмов. Сервис включает:
        </p>
        <InfoList
          items={[
            "Просмотр трейлеров и полных фильмов",
            "Создание списка избранного",
            "Различные уровни подписки",
            "Персонализированные рекомендации",
          ]}
        />
      </InfoSection>

      <InfoSection title="3. Подписки и платежи">
        <InfoList
          items={plans.map(({ key, name, text }) => ({
            key,
            content: (
              <>
                <strong className="text-foreground">{name}:</strong> {text}
              </>
            ),
          }))}
        />
      </InfoSection>

      <InfoSection title="4. Правила использования">
        <p>Пользователи обязуются:</p>
        <InfoList
          items={[
            "Использовать сервис только в личных целях",
            "Не распространять контент третьим лицам",
            "Не нарушать авторские права",
            "Не использовать автоматизированные средства доступа",
            "Соблюдать законодательство РФ",
          ]}
        />
      </InfoSection>

      <InfoSection title="5. Ограничение ответственности">
        <p>
          RetroFlix не несёт ответственности за временные перебои в работе сервиса, потерю данных или любые косвенные
          убытки, связанные с использованием платформы.
        </p>
      </InfoSection>

      <InfoSection title="6. Изменения условий">
        <p>
          RetroFlix оставляет за собой право изменять данные условия в любое время. Пользователи будут уведомлены о
          существенных изменениях.
        </p>
      </InfoSection>

      <InfoSection title="7. Контактная информация">
        <p>По вопросам условий использования обращайтесь:</p>
        <ContactLinks email="legal@retroflix.com" />
      </InfoSection>
    </InfoPage>
  )
}
