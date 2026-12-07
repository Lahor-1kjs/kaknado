import type { Metadata } from "next";
import { site } from "@/content/site";
import { LegalShell, Placeholder } from "@/components/legal/legal-shell";

export const metadata: Metadata = {
  title: `Политика использования cookie — ${site.brand}`,
  robots: { index: false, follow: false },
};

export default function CookiesPolicyPage() {
  const o = site.operator;
  return (
    <LegalShell
      title="Политика использования cookie"
      version={o.cookiePolicyVersion}
    >
      <section>
        <h2>1. Что такое cookie</h2>
        <p>
          Cookie — небольшие данные, которые сайт сохраняет в браузере для
          работы функций, запоминания настроек и (при согласии) аналитики или
          маркетинга.
        </p>
      </section>
      <section>
        <h2>2. Кто использует cookie на этом сайте</h2>
        <p>
          Оператор: <Placeholder>{o.name}</Placeholder>. Контакт:{" "}
          <Placeholder>{o.email}</Placeholder>.
        </p>
      </section>
      <section>
        <h2>3. Категории</h2>
        <ul>
          <li>
            <strong>Обязательные</strong> — обеспечивают работу сайта,
            безопасность формы и сохранение вашего выбора cookie. Используются
            без отдельного согласия в объёме, необходимом для предоставления
            сервиса.
          </li>
          <li>
            <strong>Аналитические</strong> — помогают понимать посещаемость.
            Не активируются до согласия. Сейчас аналитические сервисы не
            подключены.
          </li>
          <li>
            <strong>Маркетинговые</strong> — для рекламных измерений. Не
            активируются до согласия. Сейчас маркетинговые пиксели не
            подключены.
          </li>
        </ul>
      </section>
      <section>
        <h2>4. Хранение выбора</h2>
        <p>
          Ваш выбор категорий сохраняется локально в браузере (localStorage) с
          указанием версии политики и времени обновления. Вы можете изменить
          настройки позже через ссылку «Настройки cookie» в подвале сайта.
        </p>
      </section>
      <section>
        <h2>5. Сторонние сервисы</h2>
        <p>
          Зарубежная аналитика и рекламные пиксели по умолчанию не
          подключаются. Если оператор подключит сервис, список получателей и
          передаваемых данных должен быть обновлён здесь до запуска:{" "}
          <Placeholder>[список cookie/сервисов после подключения]</Placeholder>
          .
        </p>
      </section>
    </LegalShell>
  );
}
