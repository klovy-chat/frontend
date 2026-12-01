import { useTranslation } from "react-i18next";
import "../../styles/common/stage-announcement.css";

const BLOG_POST_URL =
  "https://klovy.chat/blog/saying-goodbye-to-klovy-chat";

export function StageAnnouncement() {
  const { t } = useTranslation();

  return (
    <aside className="stage-announcement" aria-label={t("stageAnnouncement.ariaLabel")}>
      <div className="stage-announcement__content">
        <span>{t("stageAnnouncement.message")}</span>
        <a href={BLOG_POST_URL} target="_blank" rel="noreferrer">
          {t("stageAnnouncement.link")}
        </a>
      </div>
    </aside>
  );
}
