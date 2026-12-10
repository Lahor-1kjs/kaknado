import { MessageCircle, Send } from "lucide-react";
import { buttonClasses } from "@/components/ui/button";
import { telegramLink, whatsappLink } from "@/content/site";

type Props = {
  /** Текст, который подставится в сообщение клиента */
  message?: string;
  size?: "md" | "lg";
  className?: string;
  /** Одинаковый вид обеих кнопок (для карточек) */
  secondary?: boolean;
};

export function ContactButtons({ message, size = "lg", className, secondary }: Props) {
  return (
    <div className={["flex flex-col gap-3 sm:flex-row", className].filter(Boolean).join(" ")}>
      <a
        href={telegramLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClasses(secondary ? "secondary" : "primary", size, "sm:min-w-[200px]")}
      >
        <Send className="h-4 w-4" aria-hidden />
        Написать в Telegram
      </a>
      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonClasses("secondary", size, "sm:min-w-[200px]")}
      >
        <MessageCircle className="h-4 w-4" aria-hidden />
        Написать в WhatsApp
      </a>
    </div>
  );
}
