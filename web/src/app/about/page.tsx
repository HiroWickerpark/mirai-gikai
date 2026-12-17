import type { Metadata } from "next";
import { Disclaimer } from "@/components/disclaimer";
import { ExternalLink } from "@/components/external-link";
import {
  GITHUB_ISSUES,
  GITHUB_REPO,
  NARA_CITY_COUNCIL,
} from "@/config/external-links";

export const metadata: Metadata = { title: "このサイトについて" };

export default function AboutPage() {
  return (
    <>
      <h1>このサイトについて</h1>
      <Disclaimer />
      <h2>目的</h2>
      <p>
        「みらい議会＠奈良市」は、奈良市議会の定例会・臨時会ごとに、議案・審議結果・一般質問・議員名簿を公式資料に基づいてまとめ、市民が議会の記録をたどりやすくするための、個人が非公式に運営する閲覧専用サイトです。
      </p>
      <h2>掲載方針</h2>
      <ul>
        <li>議案は報告・諮問・決議・請願を含めて全件掲載します。</li>
        <li>
          一般質問は議員1人ごとにまとめ、何を聞き、どう答えられたかを示します。評価・点数付けはしません。
        </li>
        <li>
          未公表の採決結果や質疑は推測で書きません。結果が未確定のものは「採決予定」、議決を伴わないものは「議決なし」と言葉で表示します。
        </li>
        <li>
          会派別の賛否は、公式資料で公表されている範囲のみ掲載します。公表されていない場合は表を作りません。
        </li>
        <li>
          AIチャット、法案インタビュー、トピック分析などのAI機能はありません。
        </li>
      </ul>
      <h2>情報源</h2>
      <p>
        奈良市議会が公表する議案一覧・審議結果・一般質問・議員名簿などの公式資料を情報源としています。各議案・質問のページから公式資料へのリンクを示します。公式資料は{" "}
        <ExternalLink href={NARA_CITY_COUNCIL}>
          奈良市議会公式サイト
        </ExternalLink>{" "}
        でも確認できます。
      </p>
      <h2>運営とソースコード</h2>
      <p>
        本サイトは個人の非公式運営です。これは政党チームみらいが運営しているものではありません。ソースコードは{" "}
        <ExternalLink href={GITHUB_REPO}>
          fork版リポジトリ（HiroWickerpark/mirai-gikai）
        </ExternalLink>{" "}
        で公開しており、本家「みらい議会」のフォークとして、AGPL-3.0
        ライセンスの下で改変・公開しています。トップ画像はAIが生成した画像です。
      </p>
      <h2>誤りの訂正について</h2>
      <p>
        公式資料との相違など誤りを見つけた場合は、
        <ExternalLink href={GITHUB_ISSUES}>
          fork版リポジトリのIssues（誤り報告）
        </ExternalLink>
        へお知らせください。公式資料を確認のうえ訂正します。最終的な確認は、必ず奈良市議会の公式資料で行ってください。
      </p>
    </>
  );
}
