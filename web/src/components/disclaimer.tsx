import { ExternalLink } from "./external-link";
import {
  GITHUB_REPO,
  UPSTREAM_GITHUB_REPO,
  UPSTREAM_SITE,
} from "@/config/external-links";

/** FORK_GUIDELINES 必須の免責文言＋非公式運営の明記＋ソース公開リンク */
export function Disclaimer() {
  return (
    <div className="disclaimer">
      <p>
        <strong>
          これは政党チームみらいが運営しているものではありません。
        </strong>
        本サイト「みらい議会＠奈良市」は、個人が非公式に運営する、奈良市議会の記録を閲覧するためのサイトです。奈良市・奈良市議会の公式サイトでもありません。
      </p>
      <p>
        本サイトのソースコードは{" "}
        <ExternalLink href={GITHUB_REPO}>
          fork版リポジトリ（HiroWickerpark/mirai-gikai）
        </ExternalLink>{" "}
        で公開しています。本家「みらい議会」は{" "}
        <ExternalLink href={UPSTREAM_SITE}>本家サイト</ExternalLink>、fork元は{" "}
        <ExternalLink href={UPSTREAM_GITHUB_REPO}>
          本家リポジトリ（team-mirai/mirai-gikai）
        </ExternalLink>{" "}
        です。
      </p>
    </div>
  );
}
