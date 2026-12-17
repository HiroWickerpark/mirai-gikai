import type { Metadata } from "next";
import { getSiteData } from "@/lib/data/repository";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "議員名簿" };

export default async function MembersPage() {
  const { members } = await getSiteData();
  return (
    <>
      <h1>議員名簿</h1>
      <p>
        奈良市議会議員の名簿です。会派は市議会公式の議員名簿に基づき、所属党派は選挙時の届出を公式の選挙結果で確認できた場合のみ表示します。確認できていない場合は表示せず、注記でその旨を示します。
      </p>
      <h2>{`議員一覧（全${members.length}人）`}</h2>
      {members.length === 0 ? (
        <p>議員データはまだ登録されていません。</p>
      ) : (
        <ul className="card-list">
          {members.map((member) => (
            <li key={member.id} className="card">
              <h3>
                {member.name}議員
                {member.reading ? `（${member.reading}）` : ""}
              </h3>
              <ul>
                <li>{`会派：${member.faction || "未登録"}${member.isFactionRepresentative ? "（会派代表者）" : ""}`}</li>
                <li>
                  {member.partyFiling
                    ? `所属党派（選挙時の届出）：${member.partyFiling}`
                    : "所属党派（選挙時の届出）：公式資料で確認できていないため表示していません＊"}
                </li>
                {member.role ? <li>{`役職：${member.role}`}</li> : null}
              </ul>
              {member.note ? <p className="note">{member.note}</p> : null}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
