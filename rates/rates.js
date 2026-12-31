/* ==========================================================================
   진구니 스튜디오 — 확률 공개 페이지(허브 · 게임별 전용) 언어 전환 (KO / EN / JA / ZH-TW)
   · HTML 은 한국어로 작성되어 있고, 이 사전이 EN / JA / ZH-TW 문구를 덮어쓴다.
   · 사이트 공용 키('jinguni-studio-lang')와 분리된 키를 쓰고, 첫 방문은 브라우저 언어.
   ========================================================================== */
(function () {
  'use strict';
  var DICT = {
  "meta.title": {"ko": "확률형 아이템 확률 공개 — 스타디움 나이트 · 던전 블레이즈 | 진구니 스튜디오", "en": "Draw Rates — Stadium Night · Dungeon Blaze | Jinguni Studio", "ja": "提供割合 — スタジアムナイト・ダンジョンブレイズ | ジングニスタジオ", "zh-TW": "機率公開 — 球場之夜・地下城烈焰 | Jinguni Studio"},
  "meta.desc": {"ko": "진구니 스튜디오 두 게임의 확률형 아이템 확률을 공개합니다. 《스타디움 나이트 카드 베이스볼》 SSR 3% · SR 12% · R 35% · N 50% · 50회 천장 · 10연차 SR 이상 보장, 《던전 블레이즈》 일반 20% · 고급 35% · 희귀 28% · 영웅 13% · 전설 4% · 30회 천장 · 세트 옵션·강화 확률.", "en": "Published rates for both Jinguni Studio games: Stadium Night Card Baseball (SSR 3%, SR 12%, R 35%, N 50%, 50-draw pity, 10-pull SR+ guarantee) and Dungeon Blaze (Common 20%, Uncommon 35%, Rare 28%, Heroic 13%, Legendary 4%, 30-draw pity, set-option and enhancement rates).", "ja": "ジングニスタジオの2タイトルの提供割合を公開します。『スタジアムナイト・カードベースボール』SSR 3%・SR 12%・R 35%・N 50%・50回天井・10連SR以上保証、『ダンジョンブレイズ』ノーマル20%・アンコモン35%・レア28%・ヒーロー13%・レジェンド4%・30回天井・セットオプション・強化の割合。", "zh-TW": "公開 Jinguni Studio 兩款遊戲的機率：《球場之夜卡牌棒球》SSR 3%、SR 12%、R 35%、N 50%，50 抽保底、十連必得 SR 以上；《地下城烈焰》一般 20%、精良 35%、稀有 28%、英雄 13%、傳說 4%，30 抽保底，套裝與強化機率。"},
  "hero.eyebrow": {"ko": "RATES", "en": "RATES", "ja": "RATES", "zh-TW": "RATES"},
  "hero.title": {"ko": "확률형 아이템 확률 공개", "en": "Published Draw Rates", "ja": "提供割合の公開", "zh-TW": "機率型商品機率公開"},
  "hero.sub": {"ko": "DRAW RATES", "en": "DRAW RATES", "ja": "DRAW RATES", "zh-TW": "DRAW RATES"},
  "hero.m1": {"ko": "시행일 2026-12-31", "en": "Effective 2026-12-31", "ja": "施行日 2026-12-31", "zh-TW": "生效日 2026-12-31"},
  "hero.m2": {"ko": "게임 2종 — 스타디움 나이트 · 던전 블레이즈", "en": "Two games — Stadium Night · Dungeon Blaze", "ja": "2タイトル — スタジアムナイト・ダンジョンブレイズ", "zh-TW": "兩款遊戲 — 球場之夜・地下城烈焰"},
  "hero.m3": {"ko": "진구니 스튜디오 · Jinguni Studio", "en": "Jinguni Studio", "ja": "ジングニスタジオ · Jinguni Studio", "zh-TW": "Jinguni Studio"},
  "skip": {"ko": "본문으로 바로가기", "en": "Skip to content", "ja": "本文へスキップ", "zh-TW": "跳至主要內容"},
  "intro": {"ko": "이 페이지는 진구니 스튜디오가 운영하는 두 게임 — 《스타디움 나이트 카드 베이스볼》과 《던전 블레이즈》 — 의 확률형 아이템 확률, 세트 옵션·강화 확률, 그리고 천장·보장 규칙과 그 계산식을 공개합니다. 표의 값은 각 게임이 실제로 쓰는 값과 같습니다. 야구 카드는 게임 서버의 원격 설정(배포판 2 · 2026-12-31), 던전 블레이즈는 배포 빌드(v3.0.x) 코드에 들어 있는 값입니다.", "en": "This page publishes the chance-based item rates of the two games Jinguni Studio runs — Stadium Night Card Baseball and Dungeon Blaze — together with set-option and enhancement rates and the pity and guarantee rules and formulas. The values equal what each game actually uses: for the card game, the server's remote configuration (revision 2, 2026-12-31); for Dungeon Blaze, the constants in the release build (v3.0.x).", "ja": "本ページでは、ジングニスタジオが運営する2タイトル — 『スタジアムナイト・カードベースボール』と『ダンジョンブレイズ』 — の確率型アイテムの提供割合、セットオプション・強化の割合、天井・保証のルールと計算式を公開します。表の値は各ゲームが実際に用いている値と同じです。カードゲームはサーバーのリモート設定（リビジョン2・2026-12-31）、ダンジョンブレイズは配布ビルド（v3.0.x）のコード内の値です。", "zh-TW": "本頁公開 Jinguni Studio 營運之兩款遊戲 — 《球場之夜卡牌棒球》與《地下城烈焰》 — 的機率型商品機率、套裝與強化機率，以及保底與保證規則及其計算式。表列數值與各遊戲實際使用值相同：卡牌遊戲取用伺服器遠端設定（修訂 2，2026-12-31），《地下城烈焰》取用發行版本（v3.0.x）程式碼中的常數。"},
  "jump.h": {"ko": "게임 선택", "en": "Choose a game", "ja": "ゲームを選ぶ", "zh-TW": "選擇遊戲"},
  "jump.bb": {"ko": "《스타디움 나이트 카드 베이스볼》", "en": "Stadium Night Card Baseball", "ja": "『スタジアムナイト・カードベースボール』", "zh-TW": "《球場之夜卡牌棒球》"},
  "jump.bb.sub": {"ko": "선수 카드 뽑기 — SSR 3.0000% · 50회 천장 · 10연차 SR 이상 보장", "en": "Player card draw — SSR 3.0000%, 50-draw pity, 10-pull SR+ guarantee", "ja": "選手カード抽選 — SSR 3.0000%・50回天井・10連SR以上保証", "zh-TW": "選手卡抽卡 — SSR 3.0000%、50 抽保底、十連必得 SR 以上"},
  "jump.db": {"ko": "《던전 블레이즈》", "en": "Dungeon Blaze", "ja": "『ダンジョンブレイズ』", "zh-TW": "《地下城烈焰》"},
  "jump.db.sub": {"ko": "장비 뽑기 — 전설 4.0000% · 30회 천장 · 10회 영웅 이상 보장", "en": "Gear draw — Legendary 4.0000%, 30-draw pity, 10-draw Heroic+ guarantee", "ja": "装備抽選 — レジェンド 4.0000%・30回天井・10回ヒーロー以上保証", "zh-TW": "裝備抽卡 — 傳說 4.0000%、30 抽保底、十抽必得英雄以上"},
  "s1.h": {"ko": "1. 적용 게임과 공통 안내", "en": "1. Games covered and common notices", "ja": "1. 対象ゲームと共通の告知", "zh-TW": "1. 適用遊戲與共同告知"},
  "s1.k.operator": {"ko": "운영", "en": "Operator", "ja": "運営", "zh-TW": "營運"},
  "s1.v.operator": {"ko": "진구니 스튜디오 (Jinguni Studio)", "en": "Jinguni Studio", "ja": "ジングニスタジオ（Jinguni Studio）", "zh-TW": "Jinguni Studio（진구니 스튜디오）"},
  "s1.k.games": {"ko": "적용 게임", "en": "Games covered", "ja": "対象ゲーム", "zh-TW": "適用遊戲"},
  "s1.v.games": {"ko": "《스타디움 나이트 카드 베이스볼》 · 《던전 블레이즈》 (Android)", "en": "Stadium Night Card Baseball · Dungeon Blaze (Android)", "ja": "『スタジアムナイト・カードベースボール』・『ダンジョンブレイズ』（Android）", "zh-TW": "《球場之夜卡牌棒球》、《地下城烈焰》（Android）"},
  "s1.k.effective": {"ko": "시행일", "en": "Effective", "ja": "施行日", "zh-TW": "生效日"},
  "s1.v.effective": {"ko": "2026-12-31", "en": "2026-12-31", "ja": "2026-12-31", "zh-TW": "2026-12-31"},
  "s1.k.contact": {"ko": "문의", "en": "Contact", "ja": "お問い合わせ", "zh-TW": "聯絡"},
  "s1.k.source": {"ko": "값의 출처", "en": "Source of values", "ja": "値の出典", "zh-TW": "數值來源"},
  "s1.v.source": {"ko": "야구 카드는 게임 서버 원격 설정(배포판 2) · 던전 블레이즈는 배포 빌드(v3.0.x) 코드 — 표의 값은 각 게임이 실제 추첨에 쓰는 값과 같습니다.", "en": "Card game: the game server's remote configuration (revision 2). Dungeon Blaze: the release build (v3.0.x) constants. The tables match the values each game uses for its draws.", "ja": "カードゲーム：ゲームサーバーのリモート設定（リビジョン2）。ダンジョンブレイズ：配布ビルド（v3.0.x）のコード。表の値は各ゲームが実際の抽選に用いる値と同じです。", "zh-TW": "卡牌遊戲：遊戲伺服器遠端設定（修訂 2）；《地下城烈焰》：發行版本（v3.0.x）程式碼。表列數值與各遊戲實際抽獎使用值相同。"},
  "s1.k.change": {"ko": "변경 안내", "en": "Changes", "ja": "変更の告知", "zh-TW": "變更告知"},
  "s1.v.change": {"ko": "확률이나 규칙을 바꿀 때는 게임 내 공지와 이 페이지에 변경 전·후 값을 미리 안내합니다.", "en": "When rates or rules change, the before-and-after values are announced in the game and on this page in advance.", "ja": "提供割合やルールを変更する場合は、変更前後の値をゲーム内のお知らせと本ページで事前に案内します。", "zh-TW": "調整機率或規則時，將於遊戲內公告與本頁提前說明變更前後數值。"},
  "s2.h": {"ko": "2. 《스타디움 나이트 카드 베이스볼》 — 선수 카드 뽑기", "en": "2. Stadium Night Card Baseball — player card draw", "ja": "2. 『スタジアムナイト・カードベースボール』 — 選手カード抽選", "zh-TW": "2. 《球場之夜卡牌棒球》 — 選手卡抽卡"},
  "s2-1.h": {"ko": "2-1. 게임 및 아이템 정보", "en": "2-1. Game and item", "ja": "2-1. ゲームとアイテム", "zh-TW": "2-1. 遊戲與商品資訊"},
  "bb.k.item": {"ko": "확률형 아이템", "en": "Chance-based item", "ja": "確率型アイテム", "zh-TW": "機率型商品"},
  "bb.v.item": {"ko": "선수 카드 뽑기 — 1회 뽑기 / 10연차 뽑기", "en": "Player card draw — single / 10-pull", "ja": "選手カード抽選 — 1回／10連", "zh-TW": "選手卡抽卡 — 單抽／十連"},
  "bb.k.currency": {"ko": "사용 재화", "en": "Currency", "ja": "使用通貨", "zh-TW": "使用貨幣"},
  "bb.v.currency": {"ko": "게임 내 유료 재화 ‘보석’ — 1회 60보석 · 10연차 540보석", "en": "In-game paid currency “gems” — 60 per draw, 540 per 10-pull", "ja": "ゲーム内の有償通貨「ジェム」 — 1回60・10連540", "zh-TW": "遊戲內付費貨幣「寶石」 — 單抽 60、十連 540"},
  "bb.k.pool": {"ko": "카드 풀", "en": "Card pool", "ja": "カードプール", "zh-TW": "卡池"},
  "bb.v.pool": {"ko": "144명 — 전원 가상의 창작 선수 (SSR 10 · SR 50 · R 55 · N 29)", "en": "144 players — all fictional (SSR 10 · SR 50 · R 55 · N 29)", "ja": "144名 — すべて架空の選手（SSR 10・SR 50・R 55・N 29）", "zh-TW": "144 名 — 全為虛構選手（SSR 10、SR 50、R 55、N 29）"},
  "bb.k.method": {"ko": "추첨 방식", "en": "Draw method", "ja": "抽選方法", "zh-TW": "抽獎方式"},
  "bb.v.method": {"ko": "서버가 등급을 먼저 추첨한 뒤, 해당 등급 선수 중 같은 확률로 1명을 무작위로 고릅니다.", "en": "The server draws a rarity, then picks one player of that rarity uniformly at random.", "ja": "サーバーが先にレア度を抽選し、そのレア度の選手から同確率で1名を無作為に選びます。", "zh-TW": "伺服器先抽出稀有度，再從該稀有度選手中等機率隨機選出 1 名。"},
  "bb.k.log": {"ko": "확률 로그", "en": "Draw log", "ja": "抽選ログ", "zh-TW": "抽獎紀錄"},
  "bb.v.log": {"ko": "추첨 1건마다 결과와 그때 적용된 확률표·천장 상태를 서버에 기록하며 180일 이상 보관합니다.", "en": "Every draw is recorded on the server with its result and the applied rate table and pity state, kept for at least 180 days.", "ja": "抽選1件ごとに結果とその時点の提供割合表・天井の状態をサーバーに記録し、180日以上保管します。", "zh-TW": "每次抽獎皆於伺服器記錄結果與當時機率表、保底狀態，保存 180 日以上。"},
  "s2-2.h": {"ko": "2-2. 등급별 확률 (1회 추첨 기준)", "en": "2-2. Rates by rarity (per single draw)", "ja": "2-2. レア度別の提供割合（1回抽選あたり）", "zh-TW": "2-2. 各稀有度機率（單次抽獎）"},
  "th.grade": {"ko": "등급", "en": "Rarity", "ja": "レア度", "zh-TW": "稀有度"},
  "th.pct": {"ko": "확률", "en": "Rate", "ja": "提供割合", "zh-TW": "機率"},
  "th.n": {"ko": "해당 등급 선수 수", "en": "Players of that rarity", "ja": "該レア度の選手数", "zh-TW": "該稀有度選手數"},
  "th.unit": {"ko": "선수 1장당 확률", "en": "Rate per card", "ja": "選手1枚あたり", "zh-TW": "每張選手卡"},
  "th.total": {"ko": "합계", "en": "Total", "ja": "合計", "zh-TW": "合計"},
  "bb.s2.note": {"ko": "위 값은 1회 추첨에 적용되는 기본 확률입니다. 2-4의 천장·10연차 보장이 작동하면 장기 평균 확률은 이 값과 달라집니다. ‘선수 1장당 확률’ = 등급 확률 ÷ 해당 등급 선수 수 이며, 소수점 다섯째 자리에서 반올림했습니다.", "en": "These are the base rates applied to each single draw. With the pity and 10-pull guarantee in 2-4, the long-run average differs. “Rate per card” = rarity rate ÷ number of players of that rarity, rounded to four decimals.", "ja": "上記は1回抽選に適用される基本の割合です。2-4の天井・10連保証が働く場合、長期的な平均は異なります。「選手1枚あたり」＝レア度の割合÷該レア度の選手数（小数第5位で四捨五入）。", "zh-TW": "上列為單次抽獎適用的基本機率。2-4 的保底與十連保證生效時，長期平均會與此不同。「每張選手卡」＝稀有度機率÷該稀有度選手數（四捨五入至小數第四位）。"},
  "s2-3.h": {"ko": "2-3. 선수 144명 개별 확률", "en": "2-3. Individual rate of each of the 144 players", "ja": "2-3. 144名の選手別提供割合", "zh-TW": "2-3. 144 名選手個別機率"},
  "s2-3.lead": {"ko": "같은 등급 안에서는 모든 선수가 같은 확률로 추첨됩니다. 표의 선수·구단은 모두 가상의 창작물이며 실존 인물·구단과 관계가 없습니다.", "en": "Within a rarity every player has the same chance. All players and clubs are fictional.", "ja": "同じレア度の中ではすべての選手が同確率です。表の選手・球団はすべて架空です。", "zh-TW": "同一稀有度內所有選手機率相同。表列選手與球隊全為虛構。"},
  "th.name": {"ko": "선수", "en": "Player", "ja": "選手", "zh-TW": "選手"},
  "th.team": {"ko": "구단", "en": "Club", "ja": "球団", "zh-TW": "球隊"},
  "th.pos": {"ko": "포지션", "en": "Position", "ja": "ポジション", "zh-TW": "守位"},
  "s2-4.h": {"ko": "2-4. 특수 규칙 — 천장과 10연차 보장", "en": "2-4. Special rules — pity and 10-pull guarantee", "ja": "2-4. 特則 — 天井と10連保証", "zh-TW": "2-4. 特殊規則 — 保底與十連保證"},
  "bb.pity.h": {"ko": "50회 천장 (SSR 확정)", "en": "50-draw pity (guaranteed SSR)", "ja": "50回天井（SSR確定）", "zh-TW": "50 抽保底（必得 SSR）"},
  "bb.pity.1": {"ko": "카드 뽑기에서 SSR을 획득하지 못한 상태로 50번째 추첨에 이르면, 그 추첨의 결과는 SSR로 확정됩니다.", "en": "If the 50th draw is reached without an SSR, that draw is guaranteed SSR.", "ja": "SSRを未獲得のまま50回目に達すると、その抽選はSSRで確定します。", "zh-TW": "未獲得 SSR 而達到第 50 抽時，該次抽獎必為 SSR。"},
  "bb.pity.2": {"ko": "SSR을 획득하면 누적 횟수는 즉시 0으로 돌아갑니다(천장으로 획득한 경우 포함).", "en": "Obtaining an SSR resets the counter to 0 immediately, including a pity SSR.", "ja": "SSRを獲得すると累計回数はただちに0に戻ります（天井獲得も同じ）。", "zh-TW": "獲得 SSR 後累計次數立即歸零（含保底獲得）。"},
  "bb.pity.3": {"ko": "누적 횟수는 1회 단위로 올라가며 10연차도 10장이 차례로 계산됩니다. 예를 들어 누적 45회 상태에서 10연차를 하면 46~50번째 중 50번째 추첨이 천장입니다.", "en": "The counter rises one draw at a time; a 10-pull counts its ten cards in order. Starting at 45, the 50th draw (the 5th card of the pull) is the pity draw.", "ja": "累計は1回ずつ増え、10連も10枚を順に数えます。累計45回から10連を引くと46〜50回目のうち50回目が天井です。", "zh-TW": "累計以單抽累加，十連的 10 張依序計算。累計 45 抽時十連，第 46～50 抽中的第 50 抽為保底。"},
  "bb.pity.4": {"ko": "1회 뽑기와 10연차 모두 같은 규칙이 적용되며, 게임 화면 ‘카드 뽑기’의 게이지에 현재 누적 횟수가 표시됩니다.", "en": "The same rule applies to single and 10-pull draws; the pity gauge on the card draw screen shows the count.", "ja": "1回・10連とも同じ規則で、ゲーム画面「カード抽選」のゲージに現在の累計回数が表示されます。", "zh-TW": "單抽與十連適用相同規則，遊戲畫面「抽卡」的進度條顯示目前累計次數。"},
  "bb.pity.5": {"ko": "확률표(SSR 3% · SR 12% · R 35% · N 50%)는 천장과 별개로 매 추첨에 적용되며, 천장은 그 추첨의 등급만 SSR로 바꿉니다.", "en": "The rate table (SSR 3%, SR 12%, R 35%, N 50%) applies to every draw independently of pity; pity changes only that draw's rarity.", "ja": "提供割合表（SSR 3%・SR 12%・R 35%・N 50%）は天井とは別に毎回適用され、天井はその回のレア度のみをSSRに変えます。", "zh-TW": "機率表（SSR 3%、SR 12%、R 35%、N 50%）與保底獨立適用於每次抽獎；保底僅改變該次抽獎的稀有度。"},
  "bb.ten.h": {"ko": "10연차 SR 이상 1장 보장", "en": "10-pull guarantee: at least one SR or better", "ja": "10連でSR以上1枚保証", "zh-TW": "十連必得 1 張 SR 以上"},
  "bb.ten.1": {"ko": "10연차에서 첫 9장 중 SR 이상이 한 장도 없으면, 10번째 카드가 SR 이상으로 확정됩니다.", "en": "If the first nine cards contain no SR or better, the 10th card is guaranteed SR or better.", "ja": "最初の9枚にSR以上が1枚もない場合、10枚目がSR以上で確定します。", "zh-TW": "前 9 張若無 SR 以上，第 10 張必為 SR 以上。"},
  "bb.ten.2": {"ko": "10번째 카드가 기본 추첨에서 SSR이면 그대로 SSR이 되고, SSR이 아닐 때만 SR로 바뀝니다. 보장 때문에 SSR 확률이 낮아지지는 않습니다.", "en": "If the 10th card is an SSR in the base draw it stays SSR; it becomes SR only when it is not an SSR. The guarantee never lowers the SSR chance.", "ja": "10枚目が基本抽選でSSRならそのままSSR、SSRでない場合のみSRに変わります。保証でSSRの確率が下がることはありません。", "zh-TW": "第 10 張若基本抽獎為 SSR 則維持 SSR，僅在非 SSR 時改為 SR。保證不會降低 SSR 機率。"},
  "bb.cond.h": {"ko": "확정 슬롯(10번째 카드)의 조건부 확률 계산식", "en": "Conditional probability of the guaranteed slot (10th card)", "ja": "確定スロット（10枚目）の条件付き確率の計算式", "zh-TW": "保證欄位（第 10 張）的條件機率計算式"},
  "bb.cond.lead": {"ko": "아래는 기본 확률 기준(천장이 걸리지 않은 상태)의 계산입니다.", "en": "Calculated with the base rates, with no pity draw involved.", "ja": "基本割合（天井がかかっていない状態）での計算です。", "zh-TW": "以基本機率計算（未觸發保底）。"},
  "bb.cond.note": {"ko": "천장이 걸린 추첨은 SSR로 확정되므로 위 SSR 값보다 높아집니다. 그 밖의 경우 10연차 보장은 SSR 확률을 낮추지 않고, SR이 나올 자리 일부를 SR 이상으로 올립니다.", "en": "A pity draw is guaranteed SSR, so its SSR chance is higher than above. Otherwise the guarantee never lowers the SSR chance; it lifts part of the SR outcomes to SR or better.", "ja": "天井がかかった抽選はSSR確定のため上記のSSR値より高くなります。それ以外では、10連保証はSSRの確率を下げず、SRが出る部分の一部をSR以上に引き上げます。", "zh-TW": "觸發保底的抽獎必為 SSR，其 SSR 機率會高於上列數值。其餘情況下，十連保證不降低 SSR 機率，而是把部分 SR 結果提升為 SR 以上。"},
  "bb.f": {"ko": "P(앞 9장에 SR 이상 0장) = (1 − 0.03 − 0.12)<sup>9</sup> = 0.85<sup>9</sup> = <b>23.1617%</b>\n\n10번째 카드\n  SSR = 0.03                                              = <b>3.0000%</b>\n  SR  = 0.231617 × 0.97 + (1 − 0.231617) × 0.12           = <b>31.6874%</b>\n  R   = (1 − 0.231617) × 0.35                             = <b>26.8934%</b>\n  N   = (1 − 0.231617) × 0.50                             = <b>38.4192%</b>\n  합계                                                    = <b>100.0000%</b>\n\n1~9번째 카드 = SSR 3.0000% · SR 12.0000% · R 35.0000% · N 50.0000%", "en": "P(no SR+ in the first 9) = (1 − 0.03 − 0.12)<sup>9</sup> = 0.85<sup>9</sup> = <b>23.1617%</b>\n\n10th card\n  SSR = 0.03                                              = <b>3.0000%</b>\n  SR  = 0.231617 × 0.97 + (1 − 0.231617) × 0.12           = <b>31.6874%</b>\n  R   = (1 − 0.231617) × 0.35                             = <b>26.8934%</b>\n  N   = (1 − 0.231617) × 0.50                             = <b>38.4192%</b>\n  total                                                   = <b>100.0000%</b>\n\nCards 1–9 = SSR 3.0000% · SR 12.0000% · R 35.0000% · N 50.0000%", "ja": "P(最初の9枚にSR以上0枚) = (1 − 0.03 − 0.12)<sup>9</sup> = 0.85<sup>9</sup> = <b>23.1617%</b>\n\n10枚目\n  SSR = 0.03                                              = <b>3.0000%</b>\n  SR  = 0.231617 × 0.97 + (1 − 0.231617) × 0.12           = <b>31.6874%</b>\n  R   = (1 − 0.231617) × 0.35                             = <b>26.8934%</b>\n  N   = (1 − 0.231617) × 0.50                             = <b>38.4192%</b>\n  合計                                                    = <b>100.0000%</b>\n\n1〜9枚目 = SSR 3.0000% · SR 12.0000% · R 35.0000% · N 50.0000%", "zh-TW": "P(前 9 張沒有 SR 以上) = (1 − 0.03 − 0.12)<sup>9</sup> = 0.85<sup>9</sup> = <b>23.1617%</b>\n\n第 10 張\n  SSR = 0.03                                              = <b>3.0000%</b>\n  SR  = 0.231617 × 0.97 + (1 − 0.231617) × 0.12           = <b>31.6874%</b>\n  R   = (1 − 0.231617) × 0.35                             = <b>26.8934%</b>\n  N   = (1 − 0.231617) × 0.50                             = <b>38.4192%</b>\n  合計                                                    = <b>100.0000%</b>\n\n第 1～9 張 = SSR 3.0000% · SR 12.0000% · R 35.0000% · N 50.0000%"},
  "s2-5.h": {"ko": "2-5. 참고 — 천장·보장을 반영한 장기 실효 확률", "en": "2-5. Reference — long-run effective rates", "ja": "2-5. 参考 — 天井・保証を反映した長期的な実効割合", "zh-TW": "2-5. 參考 — 含保底與保證的長期實際機率"},
  "bb.eff.lead": {"ko": "공시 확률은 매 추첨에 적용되는 기본 확률입니다. 천장과 보장이 반복해서 작동할 때의 장기 평균은 아래와 같습니다(참고치).", "en": "The published rates are the base rates for each draw. With pity and the guarantee working repeatedly, the long-run average is as follows (reference).", "ja": "公開割合は毎回の抽選に適用される基本割合です。天井と保証が繰り返し働く場合の長期平均は以下です（参考値）。", "zh-TW": "公開機率為每次抽獎的基本機率。保底與保證反覆作用時的長期平均如下（參考值）。"},
  "th.kind": {"ko": "구분", "en": "Mode", "ja": "区分", "zh-TW": "類別"},
  "bb.eff.r1": {"ko": "1회 뽑기 (천장만 반영)", "en": "Single draw (pity only)", "ja": "1回抽選（天井のみ）", "zh-TW": "單抽（僅計保底）"},
  "bb.eff.r2": {"ko": "10연차 1장당 평균 (천장 + 10연차 보장)", "en": "10-pull, average per card (pity + guarantee)", "ja": "10連1枚あたりの平均（天井＋保証）", "zh-TW": "十連每張平均（保底＋保證）"},
  "bb.eff.note": {"ko": "1회 추첨의 SSR 실효 확률 = 3% ÷ (1 − 0.97^50) = 3.8366%. 2026-12-31 서버의 실제 추첨 코드로 10,000회를 돌린 검증 결과는 SSR 3.68% · SR 13.69% · R 34.40% · N 48.23%, 10연차 보장 발동 221회 모두 SR 이상이었습니다(표본 오차 범위 안에서 일치).", "en": "Effective SSR rate of a single draw = 3% ÷ (1 − 0.97^50) = 3.8366%. A 10,000-draw run of the live draw code on 2026-12-31 gave SSR 3.68%, SR 13.69%, R 34.40%, N 48.23%, and all 221 triggers of the 10-pull guarantee produced SR or better (consistent within sampling error).", "ja": "1回抽選のSSR実効割合＝3%÷（1−0.97^50）＝3.8366%。2026-12-31に実際の抽選コードで10,000回を実行した検証ではSSR 3.68%・SR 13.69%・R 34.40%・N 48.23%、10連保証の発動221回はすべてSR以上でした（標本誤差の範囲内）。", "zh-TW": "單抽 SSR 實際機率＝3%÷（1−0.97^50）＝3.8366%。2026-12-31 以實際抽獎程式執行 10,000 次的驗證結果為 SSR 3.68%、SR 13.69%、R 34.40%、N 48.23%，十連保證觸發 221 次全為 SR 以上（抽樣誤差範圍內一致）。"},
  "s3.h": {"ko": "3. 《던전 블레이즈》 — 장비 뽑기 · 세트 옵션 · 강화", "en": "3. Dungeon Blaze — gear draw, set options, enhancement", "ja": "3. 『ダンジョンブレイズ』 — 装備抽選・セットオプション・強化", "zh-TW": "3. 《地下城烈焰》 — 裝備抽卡、套裝、強化"},
  "s3-1.h": {"ko": "3-1. 게임 및 아이템 정보", "en": "3-1. Game and item", "ja": "3-1. ゲームとアイテム", "zh-TW": "3-1. 遊戲與商品資訊"},
  "db.k.item": {"ko": "확률형 아이템", "en": "Chance-based item", "ja": "確率型アイテム", "zh-TW": "機率型商品"},
  "db.v.item": {"ko": "장비 뽑기 — 1회 / 10회 (무기 · 방어구 · 장신구)", "en": "Gear draw — single / 10 (weapon · armor · accessory)", "ja": "装備抽選 — 1回／10回（武器・防具・アクセサリ）", "zh-TW": "裝備抽卡 — 單抽／十抽（武器、防具、飾品）"},
  "db.k.currency": {"ko": "사용 재화", "en": "Currency", "ja": "使用通貨", "zh-TW": "使用貨幣"},
  "db.v.currency": {"ko": "게임 내 유료 재화 ‘보석’ — 1회 30보석 · 10회 270보석", "en": "In-game paid currency “gems” — 30 per draw, 270 per 10", "ja": "ゲーム内の有償通貨「ジェム」 — 1回30・10回270", "zh-TW": "遊戲內付費貨幣「寶石」 — 單抽 30、十抽 270"},
  "db.k.grades": {"ko": "등급", "en": "Rarities", "ja": "レア度", "zh-TW": "稀有度"},
  "db.v.grades": {"ko": "일반 · 고급 · 희귀 · 영웅 · 전설 5단계", "en": "Five tiers: Common · Uncommon · Rare · Heroic · Legendary", "ja": "ノーマル・アンコモン・レア・ヒーロー・レジェンドの5段階", "zh-TW": "一般、精良、稀有、英雄、傳說 5 個等級"},
  "db.k.where": {"ko": "추첨 실행", "en": "Where the draw runs", "ja": "抽選の実行", "zh-TW": "抽獎執行"},
  "db.v.where": {"ko": "게임 앱 안에서 실행되고 결과는 기기 세이브에 저장됩니다. 서버에 확률 로그를 남기지 않습니다.", "en": "The draw runs inside the game app and the result is stored in the device save. No rate log is kept on a server.", "ja": "ゲームアプリ内で実行され、結果は端末のセーブに保存されます。サーバーに抽選ログは残しません。", "zh-TW": "於遊戲 App 內執行，結果儲存於裝置存檔。不在伺服器保留抽獎紀錄。"},
  "db.k.set": {"ko": "세트 옵션", "en": "Set option", "ja": "セットオプション", "zh-TW": "套裝屬性"},
  "db.v.set": {"ko": "뽑기·필드 드롭한 장비에는 등급에 따라 확률적으로 세트 옵션이 붙습니다 (3-4).", "en": "Gear from draws and field drops may carry a set option depending on rarity (3-4).", "ja": "抽選・ドロップで得た装備にはレア度に応じて確率でセットオプションが付きます（3-4）。", "zh-TW": "抽卡與掉落取得的裝備依稀有度有機率附帶套裝屬性（3-4）。"},
  "db.k.enh": {"ko": "장비 강화", "en": "Enhancement", "ja": "装備強化", "zh-TW": "裝備強化"},
  "db.v.enh": {"ko": "대장간에서 재화·재료를 써서 시도하며, 실패해도 강화 단계가 떨어지지 않습니다 (3-5).", "en": "Attempted at the forge with currency and materials; a failure never lowers the enhancement level (3-5).", "ja": "鍛冶場で通貨・素材を使って試行し、失敗しても強化段階は下がりません（3-5）。", "zh-TW": "於鐵匠鋪消耗貨幣與材料嘗試，失敗不會降低強化等級（3-5）。"},
  "s3-2.h": {"ko": "3-2. 등급별 확률 (1회 뽑기 기준)", "en": "3-2. Rates by rarity (per single draw)", "ja": "3-2. レア度別の割合（1回抽選あたり）", "zh-TW": "3-2. 各稀有度機率（單次抽獎）"},
  "th.n.items": {"ko": "해당 등급", "en": "Tier", "ja": "該レア度", "zh-TW": "該稀有度"},
  "db.s2.note": {"ko": "1회 뽑기에 적용되는 기본 확률입니다. 30회 천장과 10회 보장은 별도 규칙이며, 장기 평균은 3-6·3-7에 적었습니다.", "en": "Base rates for each single draw. The 30-draw pity and 10-draw guarantee are separate rules; long-run averages are in 3-6 and 3-7.", "ja": "1回抽選に適用される基本割合です。30回天井・10回保証は別の規則で、長期平均は3-6・3-7に記載しています。", "zh-TW": "為單次抽獎適用的基本機率。30 抽保底與十抽保證為另外的規則，長期平均見 3-6、3-7。"},
  "s3-3.h": {"ko": "3-3. 부위·종류별 확률 (1회 뽑기 기준)", "en": "3-3. Rates by slot and item kind (per draw)", "ja": "3-3. 部位・種類別の割合（1回抽選あたり）", "zh-TW": "3-3. 部位與種類機率（單次抽獎）"},
  "th.slot.w": {"ko": "무기 1종당 (9종)", "en": "Per weapon kind (9)", "ja": "武器1種あたり（9種）", "zh-TW": "每種武器（9 種）"},
  "th.slot.a": {"ko": "방어구 1종당 (6종)", "en": "Per armor kind (6)", "ja": "防具1種あたり（6種）", "zh-TW": "每種防具（6 種）"},
  "th.slot.c": {"ko": "장신구 1종당 (5종)", "en": "Per accessory kind (5)", "ja": "アクセサリ1種あたり（5種）", "zh-TW": "每種飾品（5 種）"},
  "db.s3.note": {"ko": "부위는 무기 40% · 방어구 40% · 장신구 20% 로 먼저 정해지고, 그 안에서 종류(검·갑옷·반지 등)를 같은 확률로 뽑습니다. 따라서 ‘종류 1개당 확률 = 등급 확률 × 부위 비중 ÷ 그 부위의 종류 수’ 입니다. 세트 옵션이 붙은 장비는 이름이 ‘세트명 + 종류’로 표시됩니다.", "en": "The slot is chosen first — weapon 40%, armor 40%, accessory 20% — then a kind (sword, armor, ring…) uniformly at random. So “rate per kind” = rarity rate × slot share ÷ number of kinds in that slot. Gear with a set option is named “set name + kind”.", "ja": "部位は武器40%・防具40%・アクセサリ20%で先に決まり、その中から種類（剣・鎧・指輪など）を同確率で選びます。したがって「種類1つあたりの割合」＝レア度の割合×部位の比率÷その部位の種類数です。セットオプション付きの装備は「セット名＋種類」と表示されます。", "zh-TW": "部位先以武器 40%、防具 40%、飾品 20% 決定，再從中隨機選出種類（劍、鎧甲、戒指等）。因此「每種機率」＝稀有度機率×部位比例÷該部位種類數。附帶套裝屬性的裝備名稱顯示為「套裝名＋種類」。"},
  "s3-4.h": {"ko": "3-4. 세트 옵션 부여 확률", "en": "3-4. Set option chance", "ja": "3-4. セットオプション付与の割合", "zh-TW": "3-4. 套裝屬性賦予機率"},
  "th.set": {"ko": "세트 옵션 부여 확률", "en": "Set option chance", "ja": "セットオプション付与率", "zh-TW": "套裝屬性賦予機率"},
  "db.s3-4.note": {"ko": "뽑기와 필드 드롭에 같은 확률이 적용됩니다. 세트는 장비가 나온 던전 구역의 세트로 정해지며, 세트 옵션이 붙으면 같은 종류라도 이름과 능력치가 달라집니다.", "en": "The same chance applies to draws and field drops. The set is the one of the dungeon area where the gear dropped, so a set item differs in name and stats even for the same kind.", "ja": "抽選とドロップで同じ割合です。セットは装備が入手されたダンジョン区域のセットで決まり、セット付きは同じ種類でも名前と能力値が変わります。", "zh-TW": "抽卡與掉落適用相同機率。套裝依取得裝備的地下城區域決定，附帶套裝屬性者即使種類相同，名稱與能力值也不同。"},
  "s3-5.h": {"ko": "3-5. 장비 강화 성공 확률", "en": "3-5. Enhancement success rate", "ja": "3-5. 装備強化の成功率", "zh-TW": "3-5. 裝備強化成功率"},
  "th.target": {"ko": "목표 단계", "en": "Target level", "ja": "目標段階", "zh-TW": "目標等級"},
  "th.enh": {"ko": "성공 확률", "en": "Success chance", "ja": "成功率", "zh-TW": "成功機率"},
  "db.s3-5.note": {"ko": "시도 1회마다 재화(골드)·재료(광석·수정·코어)가 소모됩니다. 실패하면 강화 단계는 그대로이고 재료만 소모됩니다. 강화 단계가 오를수록 필요한 재료가 늘어납니다. 장비 스탯은 강화 +1마다 8%씩 오릅니다.", "en": "Each attempt consumes currency (gold) and materials (ore, crystal, core). On failure the level stays and only the materials are spent; higher levels need more materials. Each +1 raises the gear's stats by 8%.", "ja": "1回の試行ごとに通貨（ゴールド）と素材（鉱石・水晶・コア）を消費します。失敗しても強化段階はそのままで、素材のみ消費されます。段階が上がるほど必要素材が増えます。装備ステータスは+1ごとに8%上昇します。", "zh-TW": "每次嘗試消耗貨幣（金幣）與材料（礦石、水晶、核心）。失敗時強化等級不變，僅消耗材料；等級越高所需材料越多。裝備能力值每 +1 提升 8%。"},
  "s3-6.h": {"ko": "3-6. 특수 규칙 — 천장과 10회 보장", "en": "3-6. Special rules — pity and 10-draw guarantee", "ja": "3-6. 特則 — 天井と10回保証", "zh-TW": "3-6. 特殊規則 — 保底與十抽保證"},
  "db.pity.h": {"ko": "30회 천장 (전설 확정)", "en": "30-draw pity (guaranteed Legendary)", "ja": "30回天井（レジェンド確定）", "zh-TW": "30 抽保底（必得傳說）"},
  "db.pity.1": {"ko": "장비 뽑기에서 전설을 얻지 못한 상태로 30번째 뽑기에 이르면, 그 뽑기의 등급은 전설로 확정됩니다.", "en": "If the 30th draw is reached without a Legendary, that draw is guaranteed Legendary.", "ja": "レジェンドを未獲得のまま30回目に達すると、その回のレア度はレジェンドで確定します。", "zh-TW": "未獲得傳說而達到第 30 抽時，該次抽獎稀有度必為傳說。"},
  "db.pity.2": {"ko": "전설을 얻으면 누적 횟수는 즉시 0으로 돌아갑니다(천장으로 얻은 경우 포함).", "en": "Obtaining a Legendary resets the counter to 0 immediately, including a pity Legendary.", "ja": "レジェンドを獲得すると累計回数はただちに0に戻ります（天井獲得も同じ）。", "zh-TW": "獲得傳說後累計次數立即歸零（含保底獲得）。"},
  "db.pity.3": {"ko": "누적 횟수는 1개 단위로 올라가며 10회 뽑기도 10개가 차례로 계산됩니다. 예를 들어 누적 25회 상태에서 10회 뽑기를 하면 26~30번째 중 30번째가 천장입니다.", "en": "The counter rises one item at a time; a 10-draw counts its ten items in order. Starting at 25, the 30th draw (the 5th item of the pull) is the pity draw.", "ja": "累計は1個ずつ増え、10回抽選も10個を順に数えます。累計25回から10回を引くと26〜30回目のうち30回目が天井です。", "zh-TW": "累計以單件累加，十抽的 10 件依序計算。累計 25 抽時十抽，第 26～30 抽中的第 30 抽為保底。"},
  "db.pity.4": {"ko": "1회·10회 모두 같은 규칙이며, 상점 화면에 현재 누적 횟수(예: 12/30)와 등급별 확률이 함께 표시됩니다.", "en": "The same rule applies to single and 10-draws; the shop screen shows the current count (e.g. 12/30) together with the rarity rates.", "ja": "1回・10回とも同じ規則で、ショップ画面に現在の累計回数（例：12/30）とレア度別の割合が表示されます。", "zh-TW": "單抽與十抽適用相同規則，商店畫面同時顯示目前累計次數（例：12/30）與各稀有度機率。"},
  "db.ten.h": {"ko": "10회 뽑기 영웅 이상 1개 보장", "en": "10-draw guarantee: at least one Heroic or better", "ja": "10回抽選でヒーロー以上1個保証", "zh-TW": "十抽必得 1 件英雄以上"},
  "db.ten.1": {"ko": "10회 뽑기 결과 10개 중 영웅 이상이 하나도 없으면, 10개 중 가장 낮은 등급의 장비 1개가 영웅 등급 장비로 바뀝니다.", "en": "If none of the ten items is Heroic or better, the lowest-rarity item among them is replaced with a Heroic item.", "ja": "10回の結果10個のうちヒーロー以上が1つもない場合、10個の中で最も低いレア度の装備1個がヒーロー装備に変わります。", "zh-TW": "十抽結果 10 件中若沒有英雄以上，將其中稀有度最低的 1 件替換為英雄裝備。"},
  "db.ten.2": {"ko": "영웅·전설이 이미 나왔다면 보장은 발동하지 않으며, 영웅·전설의 확률을 낮추지도 않습니다.", "en": "If a Heroic or Legendary already appeared the guarantee does not trigger, and it never lowers the Heroic or Legendary chance.", "ja": "すでにヒーロー・レジェンドが出ていれば保証は発動せず、ヒーロー・レジェンドの確率を下げることもありません。", "zh-TW": "若已出現英雄或傳說，保證不會觸發，也不會降低英雄、傳說機率。"},
  "db.cond.h": {"ko": "10회 보장의 조건부 확률 계산식", "en": "Conditional probability of the 10-draw guarantee", "ja": "10回保証の条件付き確率の計算式", "zh-TW": "十抽保證的條件機率計算式"},
  "db.cond.lead": {"ko": "아래는 기본 확률 기준(천장이 걸리지 않은 상태)의 계산입니다.", "en": "Calculated with the base rates, with no pity draw involved.", "ja": "基本割合（天井がかかっていない状態）での計算です。", "zh-TW": "以基本機率計算（未觸發保底）。"},
  "db.f": {"ko": "P(10개 모두 영웅 미만) = (1 − 0.13 − 0.04)<sup>10</sup> = 0.83<sup>10</sup> = <b>15.5160%</b>\n\n이때 바뀌는 1개의 원래 등급 (조건: 영웅 이상 0개)\n  일반 = (0.20 + 0.35 + 0.28)<sup>10</sup> − (0.35 + 0.28)<sup>10</sup>   = <b>93.6522%</b>\n  고급 = (0.35 + 0.28)<sup>10</sup> − 0.28<sup>10</sup>                     = <b>6.3459%</b>\n  희귀 = 0.28<sup>10</sup>                                                  = <b>0.0019%</b>\n  합계                                                                  = <b>100.0000%</b>\n\n→ 일반이 하나라도 있으면 그 일반이 영웅으로 바뀝니다.\n\n비용 = 1회 30보석 · 10회 270보석(1회씩 따로 10번 = 300보석보다 30보석 저렴)", "en": "P(all ten below Heroic) = (1 − 0.13 − 0.04)<sup>10</sup> = 0.83<sup>10</sup> = <b>15.5160%</b>\n\nOriginal rarity of the one item replaced (given no Heroic or better)\n  Common    = (0.20 + 0.35 + 0.28)<sup>10</sup> − (0.35 + 0.28)<sup>10</sup>  = <b>93.6522%</b>\n  Uncommon  = (0.35 + 0.28)<sup>10</sup> − 0.28<sup>10</sup>                    = <b>6.3459%</b>\n  Rare      = 0.28<sup>10</sup>                                                 = <b>0.0019%</b>\n  total                                                                   = <b>100.0000%</b>\n\n→ If there is at least one Common, that Common becomes the Heroic item.\n\nCost = 30 gems per draw · 270 gems per 10 (30 gems cheaper than ten single draws at 300)", "ja": "P(10個すべてヒーロー未満) = (1 − 0.13 − 0.04)<sup>10</sup> = 0.83<sup>10</sup> = <b>15.5160%</b>\n\n入れ替わる1個の元のレア度（条件：ヒーロー以上0個）\n  ノーマル = (0.20 + 0.35 + 0.28)<sup>10</sup> − (0.35 + 0.28)<sup>10</sup>  = <b>93.6522%</b>\n  アンコモン = (0.35 + 0.28)<sup>10</sup> − 0.28<sup>10</sup>                    = <b>6.3459%</b>\n  レア = 0.28<sup>10</sup>                                                      = <b>0.0019%</b>\n  合計                                                                     = <b>100.0000%</b>\n\n→ ノーマルが1つでもあれば、そのノーマルがヒーローに変わります。\n\n費用 = 1回30ジェム・10回270ジェム（1回を10回=300ジェムより30ジェム安い）", "zh-TW": "P(10 件全為英雄以下) = (1 − 0.13 − 0.04)<sup>10</sup> = 0.83<sup>10</sup> = <b>15.5160%</b>\n\n被替換 1 件的原稀有度（條件：無英雄以上）\n  一般 = (0.20 + 0.35 + 0.28)<sup>10</sup> − (0.35 + 0.28)<sup>10</sup>  = <b>93.6522%</b>\n  精良 = (0.35 + 0.28)<sup>10</sup> − 0.28<sup>10</sup>                    = <b>6.3459%</b>\n  稀有 = 0.28<sup>10</sup>                                              = <b>0.0019%</b>\n  合計                                                             = <b>100.0000%</b>\n\n→ 只要有 1 件一般，該件一般即變為英雄。\n\n費用 = 單抽 30 寶石、十抽 270 寶石（比單抽 10 次 300 寶石便宜 30）"},
  "s3-7.h": {"ko": "3-7. 참고 — 천장·보장을 반영한 장기 실효 확률", "en": "3-7. Reference — long-run effective rates", "ja": "3-7. 参考 — 天井・保証を反映した長期的な実効割合", "zh-TW": "3-7. 參考 — 含保底與保證的長期實際機率"},
  "db.eff.lead": {"ko": "공시 확률은 매 뽑기에 적용되는 기본 확률입니다. 천장과 10회 보장이 반복해서 작동할 때의 장기 평균은 아래와 같습니다(참고치).", "en": "The published rates are the base rates for each draw. With pity and the guarantee working repeatedly, the long-run average is as follows (reference).", "ja": "公開割合は毎回の抽選に適用される基本割合です。天井と10回保証が繰り返し働く場合の長期平均は以下です（参考値）。", "zh-TW": "公開機率為每次抽獎的基本機率。保底與十抽保證反覆作用時的長期平均如下（參考值）。"},
  "db.eff.r1": {"ko": "1회 뽑기 (천장만 반영)", "en": "Single draw (pity only)", "ja": "1回抽選（天井のみ）", "zh-TW": "單抽（僅計保底）"},
  "db.eff.r2": {"ko": "10회 1개당 평균 (천장 + 10회 보장)", "en": "10-draw, average per item (pity + guarantee)", "ja": "10回1個あたりの平均（天井＋保証）", "zh-TW": "十抽每件平均（保底＋保證）"},
  "db.eff.note": {"ko": "1회 뽑기의 전설 실효 확률 = 4% ÷ (1 − 0.96^30) = 5.6646%. 2026-12-31 배포 코드와 같은 규칙으로 서버에서 시뮬레이션한 결과(1회 200만 회 · 10회 30만 회)는 위 표와 같고, 10회 보장 발동률은 15.52%였습니다(계산값 15.5160%).", "en": "Effective Legendary rate of a single draw = 4% ÷ (1 − 0.96^30) = 5.6646%. A simulation of the same rules as the release code, run on 2026-12-31 (2 million single draws, 300,000 ten-draws), gives the table above, with the 10-draw guarantee triggering 15.52% of the time (calculated 15.5160%).", "ja": "1回抽選のレジェンド実効割合＝4%÷（1−0.96^30）＝5.6646%。2026-12-31に配布コードと同じ規則でサーバー上でシミュレーションした結果（1回200万回・10回30万回）が上表で、10回保証の発動率は15.52%でした（計算値15.5160%）。", "zh-TW": "單抽的傳說實際機率＝4%÷（1−0.96^30）＝5.6646%。2026-12-31 依發行版本相同規則於伺服器模擬（單抽 200 萬次、十抽 30 萬次）結果如上表，十抽保證觸發率為 15.52%（計算值 15.5160%）。"},
  "s4.h": {"ko": "4. 대만 지역 필수 고지 문구 (두 게임 공통)", "en": "4. Mandatory notice for Taiwan (both games)", "ja": "4. 台湾地域の義務表示（両タイトル共通）", "zh-TW": "4. 台灣地區必要告知事項（兩款遊戲共通）"},
  "s4.lead": {"ko": "아래 문구는 언어 설정과 관계없이 항상 표시되는 고정 문구이며, 두 게임 모두에 적용됩니다.", "en": "The sentence below is a fixed notice shown regardless of the language selected, and applies to both games.", "ja": "以下の文言は言語設定にかかわらず常に表示される固定表示で、両タイトルに適用されます。", "zh-TW": "以下文字為不分語言設定固定顯示之告知，適用於兩款遊戲。"},
  "lbl.ko": {"ko": "한국어", "en": "Korean", "ja": "韓国語", "zh-TW": "韓文"},
  "lbl.en": {"ko": "영어", "en": "English", "ja": "英語", "zh-TW": "英文"},
  "lbl.ja": {"ko": "일본어", "en": "Japanese", "ja": "日本語", "zh-TW": "日文"},
  "lbl.tw": {"ko": "번체 중국어 (대만)", "en": "Traditional Chinese (Taiwan)", "ja": "繁体字中国語（台湾）", "zh-TW": "繁體中文（台灣）"},
  "s5.h": {"ko": "5. 공통 고지", "en": "5. General notices", "ja": "5. 共通の告知", "zh-TW": "5. 共同告知"},
  "s5.operator": {"ko": "운영: 진구니 스튜디오 (Jinguni Studio)", "en": "Operator: Jinguni Studio", "ja": "運営：ジングニスタジオ（Jinguni Studio）", "zh-TW": "營運：Jinguni Studio（진구니 스튜디오）"},
  "s5.effective": {"ko": "시행일: 2026-12-31", "en": "Effective: 2026-12-31", "ja": "施行日：2026-12-31", "zh-TW": "生效日：2026-12-31"},
  "s5.contact": {"ko": "문의: jingunistudio@gmail.com", "en": "Contact: jingunistudio@gmail.com", "ja": "お問い合わせ：jingunistudio@gmail.com", "zh-TW": "聯絡：jingunistudio@gmail.com"},
  "s5.change": {"ko": "변경 안내: 확률이나 규칙을 변경할 때는 게임 내 공지와 이 페이지에 변경 전·후 값을 미리 안내합니다.", "en": "Changes: when rates or rules change, the before-and-after values are announced in the game and on this page in advance.", "ja": "変更の告知：提供割合やルールを変更する場合は、変更前後の値をゲーム内のお知らせと本ページで事前に案内します。", "zh-TW": "變更告知：調整機率或規則時，將於遊戲內公告與本頁提前說明變更前後數值。"},
  "s5.source": {"ko": "이 페이지의 값은 각 게임이 실제 사용하는 값과 일치하도록 관리됩니다. (스타디움 나이트 v1.3.x 서버 · 던전 블레이즈 v3.0.x 빌드 기준)", "en": "The values on this page are kept in line with what each game actually uses (Stadium Night server v1.3.x; Dungeon Blaze build v3.0.x).", "ja": "本ページの値は各ゲームが実際に用いている値と一致するよう管理しています（スタジアムナイト v1.3.x サーバー・ダンジョンブレイズ v3.0.x ビルド基準）。", "zh-TW": "本頁數值與各遊戲實際使用值保持一致（以球場之夜 v1.3.x 伺服器、地下城烈焰 v3.0.x 版本為準）。"},
  "s5.log": {"ko": "야구 카드 뽑기의 확률 로그는 서버에 180일 이상 보관합니다. 던전 블레이즈는 기기 안에서 뽑기가 실행되어 서버 확률 로그가 없습니다(2-1·3-1 참고).", "en": "Draw logs for the card game are kept on the server for at least 180 days. Dungeon Blaze draws run on the device, so there is no server-side rate log (see 2-1 and 3-1).", "ja": "カードゲームの抽選ログはサーバーに180日以上保管します。ダンジョンブレイズは端末内で抽選するためサーバーの抽選ログはありません（2-1・3-1参照）。", "zh-TW": "卡牌遊戲的抽獎紀錄於伺服器保存 180 日以上；《地下城烈焰》於裝置內抽獎，無伺服器抽獎紀錄（見 2-1、3-1）。"},
  "nav.home": {"ko": "홈", "en": "Home", "ja": "ホーム", "zh-TW": "首頁"},
  "nav.rates": {"ko": "확률 공개", "en": "Rates", "ja": "提供割合", "zh-TW": "機率公開"},
  "nav.terms": {"ko": "이용약관", "en": "Terms", "ja": "利用規約", "zh-TW": "服務條款"},
  "nav.privacy": {"ko": "개인정보처리방침", "en": "Privacy", "ja": "プライバシー", "zh-TW": "隱私權政策"},
  "nav.game": {"ko": "게임 소개", "en": "Games", "ja": "ゲーム紹介", "zh-TW": "遊戲介紹"},
  "lang.group": {"ko": "언어 선택", "en": "Language", "ja": "言語選択", "zh-TW": "語言選擇"},
  "footer.tag": {"ko": "손끝에서 오래 남는 이야기를 만듭니다.", "en": "Stories that linger at your fingertips.", "ja": "指先に長く残る物語をつくります。", "zh-TW": "創作在指尖長久留存的故事。"},
  "bb.n.SSR": {"ko": "10명", "en": "10 players", "ja": "10名", "zh-TW": "10 名"},
  "bb.n.SR": {"ko": "50명", "en": "50 players", "ja": "50名", "zh-TW": "50 名"},
  "bb.n.R": {"ko": "55명", "en": "55 players", "ja": "55名", "zh-TW": "55 名"},
  "bb.n.N": {"ko": "29명", "en": "29 players", "ja": "29名", "zh-TW": "29 名"},
  "dbg.0": {"ko": "일반", "en": "Common", "ja": "ノーマル", "zh-TW": "一般"},
  "db.card.0": {"ko": "세트 옵션 0%", "en": "Set option 0%", "ja": "セットオプション 0%", "zh-TW": "套裝屬性 0%"},
  "dbg.1": {"ko": "고급", "en": "Uncommon", "ja": "アンコモン", "zh-TW": "精良"},
  "db.card.1": {"ko": "세트 옵션 12%", "en": "Set option 12%", "ja": "セットオプション 12%", "zh-TW": "套裝屬性 12%"},
  "dbg.2": {"ko": "희귀", "en": "Rare", "ja": "レア", "zh-TW": "稀有"},
  "db.card.2": {"ko": "세트 옵션 45%", "en": "Set option 45%", "ja": "セットオプション 45%", "zh-TW": "套裝屬性 45%"},
  "dbg.3": {"ko": "영웅", "en": "Heroic", "ja": "ヒーロー", "zh-TW": "英雄"},
  "db.card.3": {"ko": "세트 옵션 75%", "en": "Set option 75%", "ja": "セットオプション 75%", "zh-TW": "套裝屬性 75%"},
  "dbg.4": {"ko": "전설", "en": "Legendary", "ja": "レジェンド", "zh-TW": "傳說"},
  "db.card.4": {"ko": "세트 옵션 100%", "en": "Set option 100%", "ja": "セットオプション 100%", "zh-TW": "套裝屬性 100%"},
  "th.ovr": {"ko": "OVR", "en": "OVR", "ja": "OVR", "zh-TW": "OVR"},
  "nav.jplegal": {"ko": "特定商取引法・資金決済法", "en": "Japan Legal Notices", "ja": "特定商取引法・資金決済法", "zh-TW": "日本法定揭露"},
  "footer.jplegal": {"ko": "特定商取引法・資金決済法", "en": "Japan Legal Notices", "ja": "特定商取引法・資金決済法", "zh-TW": "日本法定揭露"},
  "hub.intro": {"ko": "확률형 아이템을 제공하는 게임의 확률표를 게임별 전용 페이지로 공개합니다. 아래에서 게임을 선택해 주세요.", "en": "Draw-rate tables are published on a dedicated page for each game. Choose a game below.", "ja": "確率型アイテムを提供する各タイトルの提供割合表を、タイトル別の専用ページで公開しています。下からゲームをお選びください。", "zh-TW": "提供機率型商品的遊戲，其機率表分別於各遊戲專屬頁面公開。請於下方選擇遊戲。"},
  "hub.cta": {"ko": "전체 확률표 보기 →", "en": "View full rate tables →", "ja": "提供割合表をすべて見る →", "zh-TW": "查看完整機率表 →"},
  "hub.back": {"ko": "← 확률 공개 전체 보기", "en": "← All draw rates", "ja": "← 提供割合の一覧へ", "zh-TW": "← 回首頁機率公開總覽"},
  "hub.other.bb": {"ko": "《스타디움 나이트 카드 베이스볼》 확률표 →", "en": "Stadium Night Card Baseball rates →", "ja": "『スタジアムナイト・カードベースボール』提供割合 →", "zh-TW": "《球場之夜卡牌棒球》機率表 →"},
  "hub.other.db": {"ko": "《던전 블레이즈》 확률표 →", "en": "Dungeon Blaze rates →", "ja": "『ダンジョンブレイズ』提供割合 →", "zh-TW": "《地下城烈焰》機率表 →"},
  "hub.tw.h": {"ko": "대만 지역 필수 고지 문구 (두 게임 공통)", "en": "Mandatory notice for Taiwan (both games)", "ja": "台湾地域の義務表示（両タイトル共通）", "zh-TW": "台灣地區必要告知事項（兩款遊戲共通）"},
  "hub.tw.lead": {"ko": "아래 문구는 언어 설정과 관계없이 항상 표시되는 고정 문구이며, 두 게임 모두에 적용됩니다.", "en": "The sentence below is a fixed notice shown regardless of the language selected, and applies to both games.", "ja": "以下の文言は言語設定にかかわらず常に表示される固定表示で、両タイトルに適用されます。", "zh-TW": "以下文字為不分語言設定固定顯示之告知，適用於兩款遊戲。"},
  "hub.gn.h": {"ko": "공통 고지", "en": "General notices", "ja": "共通の告知", "zh-TW": "共同告知"},
  "sn.metaTitle": {"ko": "확률형 아이템 확률 공개 — 스타디움 나이트 카드 베이스볼 | 진구니 스튜디오", "en": "Draw Rates — Stadium Night Card Baseball | Jinguni Studio", "ja": "提供割合 — スタジアムナイト・カードベースボール | ジングニスタジオ", "zh-TW": "機率公開 — 球場之夜卡牌棒球 | Jinguni Studio"},
  "sn.metaDesc": {"ko": "《스타디움 나이트 카드 베이스볼》 선수 카드 뽑기의 확률형 아이템 확률을 공개합니다. SSR 3% · SR 12% · R 35% · N 50% · 50회 천장 · 10연차 SR 이상 보장 · 선수 144명 개별 확률.", "en": "Published odds for the player card draw in Stadium Night Card Baseball: SSR 3%, SR 12%, R 35%, N 50%, 50-draw pity, 10-pull SR+ guarantee, and individual rates for all 144 players.", "ja": "『スタジアムナイト・カードベースボール』選手カード抽選の提供割合を公開します。SSR 3%・SR 12%・R 35%・N 50%・50回天井・10連SR以上保証・144名の選手別割合。", "zh-TW": "公開《球場之夜卡牌棒球》選手卡抽卡的機率：SSR 3%、SR 12%、R 35%、N 50%，50 抽保底、十連必得 SR 以上，以及 144 名選手個別機率。"},
  "sn.heroTitle": {"ko": "《스타디움 나이트 카드 베이스볼》 확률 공개", "en": "Stadium Night Card Baseball — Draw Rates", "ja": "『スタジアムナイト・カードベースボール』提供割合", "zh-TW": "《球場之夜卡牌棒球》機率公開"},
  "db.metaTitle": {"ko": "확률형 아이템 확률 공개 — 던전 블레이즈 | 진구니 스튜디오", "en": "Draw Rates — Dungeon Blaze | Jinguni Studio", "ja": "提供割合 — ダンジョンブレイズ | ジングニスタジオ", "zh-TW": "機率公開 — 地下城烈焰 | Jinguni Studio"},
  "db.metaDesc": {"ko": "《던전 블레이즈》 장비 뽑기·세트 옵션·강화 확률을 공개합니다. 일반 20% · 고급 35% · 희귀 28% · 영웅 13% · 전설 4% · 30회 천장 · 10회 영웅 이상 보장 · 강화 +1~+10 성공 확률.", "en": "Published odds for Dungeon Blaze: gear draw (Common 20%, Uncommon 35%, Rare 28%, Heroic 13%, Legendary 4%), 30-draw pity, 10-draw Heroic+ guarantee, set-option and enhancement rates.", "ja": "『ダンジョンブレイズ』装備抽選・セットオプション・強化の割合を公開します。ノーマル20%・アンコモン35%・レア28%・ヒーロー13%・レジェンド4%・30回天井・10回ヒーロー以上保証・強化+1〜+10成功率。", "zh-TW": "公開《地下城烈焰》裝備抽卡、套裝與強化機率：一般 20%、精良 35%、稀有 28%、英雄 13%、傳說 4%，30 抽保底、十抽必得英雄以上，以及 +1～+10 強化成功率。"},
  "db.heroTitle": {"ko": "《던전 블레이즈》 확률 공개", "en": "Dungeon Blaze — Draw Rates", "ja": "『ダンジョンブレイズ』提供割合", "zh-TW": "《地下城烈焰》機率公開"}
  };
  var LANGS = ['ko', 'en', 'ja', 'zh-TW'];
  var KEY = 'jinguni-rates-lang';
  var doc = document;
  var root = doc.documentElement;

  /* ------------------------------------------------------------------------
     게임별 전용 페이지 (html[data-rates-page]) — 절 번호 재정리 + 페이지별 문구
     · 데이터(확률 수치·표·계산식)는 수정하지 않고, 절 번호와 안내 문구만 바꾼다.
     · 허브(/rates/)는 data-rates-page 속성이 없어 원래 문구 그대로 쓴다.
     ------------------------------------------------------------------------ */
  var PAGE = root.getAttribute('data-rates-page') || '';
  var RENUM = {
    'stadium-night': [
      [/^4\. /, '3. '],
      [/^5\. /, '4. ']
    ],
    'dungeon-blaze': [
      [/^3-(\d)\. /, '2-$1. '],
      [/^3\. /, '2. '],
      [/^4\. /, '3. '],
      [/^5\. /, '4. '],
      [/3-(\d)/g, '2-$1']
    ]
  };
  var OVERRIDE = {"stadium-night": {"s1.v.games": {"ko": "《스타디움 나이트 카드 베이스볼》 (Android)", "en": "Stadium Night Card Baseball (Android)", "ja": "『スタジアムナイト・カードベースボール』（Android）", "zh-TW": "《球場之夜卡牌棒球》（Android）"}, "s1.v.source": {"ko": "게임 서버의 원격 설정(배포판 2, 2026-12-31) — 표의 값은 게임이 실제 추첨에 쓰는 값과 같습니다.", "en": "The game server's remote configuration (revision 2, 2026-12-31) — the tables match the values the game uses for its draws.", "ja": "ゲームサーバーのリモート設定（リビジョン2・2026-12-31）— 表の値はゲームが実際の抽選に用いる値と同じです。", "zh-TW": "遊戲伺服器遠端設定（修訂 2，2026-12-31）— 表列數值與遊戲實際抽獎使用值相同。"}, "s4.h": {"ko": "3. 대만 지역 필수 고지 문구", "en": "3. Mandatory notice for Taiwan", "ja": "3. 台湾地域の義務表示", "zh-TW": "3. 台灣地區必要告知事項"}, "s4.lead": {"ko": "아래 문구는 언어 설정과 관계없이 항상 표시되는 고정 문구이며, 본 게임에 적용됩니다.", "en": "The sentence below is a fixed notice shown regardless of the language selected, and applies to this game.", "ja": "以下の文言は言語設定にかかわらず常に表示される固定表示で、本タイトルに適用されます。", "zh-TW": "以下文字為不分語言設定固定顯示之告知，適用於本遊戲。"}, "s5.log": {"ko": "야구 카드 뽑기의 확률 로그는 서버에 180일 이상 보관합니다. 추첨 1건마다 결과와 그때 적용된 확률표·천장 상태가 기록됩니다.", "en": "Draw logs for the card game are kept on the server for at least 180 days. Every draw is recorded with its result and the applied rate table and pity state.", "ja": "カードゲームの抽選ログはサーバーに180日以上保管します。抽選1件ごとに結果とその時点の提供割合表・天井の状態が記録されます。", "zh-TW": "卡牌遊戲的抽獎紀錄於伺服器保存 180 日以上，每次抽獎皆記錄結果與當時機率表、保底狀態。"}, "s5.source": {"ko": "이 페이지의 값은 게임이 실제 사용하는 값과 일치하도록 관리됩니다. (스타디움 나이트 v1.3.x 서버 기준)", "en": "The values on this page are kept in line with what the game actually uses (Stadium Night server v1.3.x).", "ja": "本ページの値はゲームが実際に用いている値と一致するよう管理しています（スタジアムナイト v1.3.x サーバー基準）。", "zh-TW": "本頁數值與遊戲實際使用值保持一致（以球場之夜 v1.3.x 伺服器為準）。"}}, "dungeon-blaze": {"s1.v.games": {"ko": "《던전 블레이즈》 (Android)", "en": "Dungeon Blaze (Android)", "ja": "『ダンジョンブレイズ』（Android）", "zh-TW": "《地下城烈焰》（Android）"}, "s1.v.source": {"ko": "배포 빌드(v3.0.x) 코드 — 표의 값은 게임이 실제 추첨에 쓰는 값과 같습니다.", "en": "The release build (v3.0.x) constants — the tables match the values the game uses for its draws.", "ja": "配布ビルド（v3.0.x）のコード — 表の値はゲームが実際の抽選に用いる値と同じです。", "zh-TW": "發行版本（v3.0.x）程式碼 — 表列數值與遊戲實際抽獎使用值相同。"}, "s4.h": {"ko": "3. 대만 지역 필수 고지 문구", "en": "3. Mandatory notice for Taiwan", "ja": "3. 台湾地域の義務表示", "zh-TW": "3. 台灣地區必要告知事項"}, "s4.lead": {"ko": "아래 문구는 언어 설정과 관계없이 항상 표시되는 고정 문구이며, 본 게임에 적용됩니다.", "en": "The sentence below is a fixed notice shown regardless of the language selected, and applies to this game.", "ja": "以下の文言は言語設定にかかわらず常に表示される固定表示で、本タイトルに適用されます。", "zh-TW": "以下文字為不分語言設定固定顯示之告知，適用於本遊戲。"}, "s5.log": {"ko": "《던전 블레이즈》는 기기 안에서 뽑기가 실행되어 서버 확률 로그가 없습니다.", "en": "Dungeon Blaze draws run on the device, so there is no server-side rate log.", "ja": "ダンジョンブレイズは端末内で抽選するためサーバーの抽選ログはありません。", "zh-TW": "《地下城烈焰》於裝置內抽獎，無伺服器抽獎紀錄。"}, "s5.source": {"ko": "이 페이지의 값은 게임이 실제 사용하는 값과 일치하도록 관리됩니다. (던전 블레이즈 v3.0.x 빌드 기준)", "en": "The values on this page are kept in line with what the game actually uses (Dungeon Blaze build v3.0.x).", "ja": "本ページの値はゲームが実際に用いている値と一致するよう管理しています（ダンジョンブレイズ v3.0.x ビルド基準）。", "zh-TW": "本頁數值與遊戲實際使用值保持一致（以地下城烈焰 v3.0.x 版本為準）。"}}};

  function renum(val) {
    var rules = RENUM[PAGE];
    if (!rules || !val) return val;
    for (var i = 0; i < rules.length; i++) {
      if (rules[i][0].test(val)) return val.replace(rules[i][0], rules[i][1]);
    }
    return val;
  }

  function t(lang, key) {
    var o = OVERRIDE[PAGE] && OVERRIDE[PAGE][key];
    if (o) return o[lang] !== undefined ? o[lang] : o.ko;
    var d = DICT[key];
    if (!d) return undefined;
    return renum(d[lang] !== undefined ? d[lang] : d.ko);
  }

  function detect() {
    var list = [];
    try {
      if (navigator.languages && navigator.languages.length) list = [].slice.call(navigator.languages);
      else if (navigator.language) list = [navigator.language];
    } catch (e) {}
    for (var i = 0; i < list.length; i++) {
      var l = String(list[i] || '').toLowerCase();
      if (l.indexOf('ja') === 0) return 'ja';
      if (l.indexOf('zh') === 0) return 'zh-TW';
      if (l.indexOf('ko') === 0) return 'ko';
      if (l.indexOf('en') === 0) return 'en';
    }
    return 'en';
  }

  function normalize(lang) { return LANGS.indexOf(lang) !== -1 ? lang : null; }

  function apply(lang) {
    var cur = normalize(lang) || 'en';
    root.setAttribute('lang', cur === 'zh-TW' ? 'zh-Hant-TW' : cur);
    var els = doc.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var v = t(cur, els[i].getAttribute('data-i18n'));
      if (v !== undefined) els[i].textContent = v;
    }
    var metas = doc.querySelectorAll('[data-i18n-meta]');
    for (var m = 0; m < metas.length; m++) {
      var mv = t(cur, metas[m].getAttribute('data-i18n-meta'));
      if (mv !== undefined) metas[m].setAttribute('content', mv);
    }
    var ariaEls = doc.querySelectorAll('[data-i18n-aria]');
    for (var a = 0; a < ariaEls.length; a++) {
      var av = t(cur, ariaEls[a].getAttribute('data-i18n-aria'));
      if (av !== undefined) ariaEls[a].setAttribute('aria-label', av);
    }
    var btns = doc.querySelectorAll('[data-lang-btn]');
    for (var b = 0; b < btns.length; b++) {
      btns[b].setAttribute('aria-pressed', btns[b].getAttribute('data-lang-btn') === cur ? 'true' : 'false');
    }
    try { localStorage.setItem(KEY, cur); } catch (e) {}
  }

  function start() {
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    apply(normalize(saved) || detect());
    var btns = doc.querySelectorAll('[data-lang-btn]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener('click', function () { apply(this.getAttribute('data-lang-btn')); });
    }
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start);
  else start();
})();
