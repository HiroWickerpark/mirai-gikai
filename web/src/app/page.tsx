import Image from "next/image";
import { Disclaimer } from "@/components/disclaimer";
import { HERO_IMAGE_BASE64 } from "@/lib/assets/hero-image";
import { SessionTabs } from "@/features/sessions/client/session-tabs";
import { getSiteData } from "@/lib/data/repository";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const data = await getSiteData();
  const fiscalYears = [...new Set(data.sessions.map((s) => s.fiscalYear))];
  return (
    <>
      <h1>みらい議会＠奈良市</h1>
      <p>
        奈良市議会を、議案と一般質問の記録から読むためのサイトです。
        {fiscalYears.length > 0
          ? `令和${fiscalYears.map((y) => y - 2018).join("・")}年度の定例会・臨時会を会期ごとにまとめ、`
          : "定例会・臨時会を会期ごとにまとめ、"}
        何が問われ、どう答えられ、どこで意見が分かれたかを、公式資料に基づいてたどれるようにしています。議案は報告・諮問・決議・請願を含めて全件掲載し、一般質問は議員1人ごとにまとめています。質問や答弁への評価・点数付けは行っていません。
      </p>
      <figure className="hero">
        <Image
          src={`data:image/jpeg;base64,${HERO_IMAGE_BASE64}`}
          alt=""
          width={1600}
          height={914}
          priority
          unoptimized
        />
        <figcaption>
          東大寺と鹿、若草山を描いたイラスト。AIが生成した画像です。
        </figcaption>
      </figure>
      <Disclaimer />
      <h2>会期ごとの記録</h2>
      <p>
        下の会期タブで、会期を切り替えて見られます。各会期の議案全件と、議員別の一般質問を表示します。タブは矢印キーでも移動できます。
      </p>
      <SessionTabs
        sessions={data.sessions}
        bills={data.bills}
        questions={data.questions}
      />
    </>
  );
}
