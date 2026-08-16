// AUD言語化ドリル 問題データ
// 映像ソース: 同一Zoomの AUDm電子テキスト（part1）＋ MCプラクティス（part2）
// 観点は 定義 / 背景 / 意味。1カード完結。「Q◯を参照」は置かない。
// MCの問題文・選択肢は転載しない。問われた判断の軸だけ言語化する。
const CATEGORIES = [
  { "id": "concept", "label": "基本概念" },
  { "id": "reporting", "label": "監査報告" },
  { "id": "control", "label": "内部統制" },
  { "id": "evidence", "label": "証拠・手続" },
  { "id": "attestation", "label": "SSARS・証明" },
  { "id": "ethics", "label": "職業倫理" }
];

const QUESTIONS = [
  {
    "id": 1,
    "category": "concept",
    "theme": "監査の目的",
    "kind": "meaning",
    "q": "財務諸表監査(financial statement audit)の目的は何か。「意見を表明する」という言葉を使って説明してください。",
    "answer": "財務諸表監査(financial statement audit)の目的は、適用される財務報告の枠組み(applicable financial reporting framework)に準拠して、すべての重要な点において適正(present fairly, in all material respects)に表示されているかどうかについて、監査人が意見を表明することである。経営者が作った財務諸表を「正しい」と保証するのではなく、利用者の意思決定に耐える表示かどうかを意見として伝える。",
    "checkpoints": [
      "目的は意見の表明であり、財務諸表(financial statements)の作成ではない",
      "「すべての重要な点において適正(present fairly, in all material respects)」と「適用される財務報告の枠組み(applicable financial reporting framework)」に触れている"
    ]
  },
  {
    "id": 2,
    "category": "concept",
    "theme": "GAAPと監査基準",
    "kind": "definition",
    "q": "GAAPと監査基準は何が違うか。誰がどちらに従うか、非発行会社(nonissuer)と発行会社(issuer)の違いも含めて説明してください。",
    "answer": "GAAPは財務諸表(financial statements)を作る側の会計ルールである。経営者が従い、作成と適正表示の最終責任も経営者にある。監査基準は監査人が従うルールで、GAAPとは別物である。非発行会社(nonissuer)の監査人はAICPAのGAAS、発行会社（公開会社(public company)）の監査人はPCAOB基準に従う。呼び方も中身も別であり、GAASの別名がPCAOB基準、ではない。",
    "checkpoints": [
      "GAAP＝経営者の会計ルール、監査基準＝監査人のルール、と分けられている",
      "非発行＝AICPA（GAAS）、発行＝PCAOB、と区別できている"
    ]
  },
  {
    "id": 3,
    "category": "concept",
    "theme": "合理的な保証(reasonable assurance)",
    "kind": "why",
    "q": "監査人が得るのは「絶対的な保証(absolute assurance)」ではなく「合理的な保証(reasonable assurance)」である。なぜ絶対的な保証は取れないのか説明してください。",
    "answer": "合理的な保証(reasonable assurance)は高い水準の保証だが、絶対的な保証(absolute assurance)ではない。監査には固有の限界(inherent limitations)がある。サンプリング、見積り、経営者による内部統制(internal control)の無効化(management override)、不正(fraud)の隠蔽(concealment)などにより、重要な虚偽表示(material misstatement)を必ず発見できるわけではない。目標は、財務諸表(financial statements)全体に重要な虚偽表示(misstatement)がないことについて合理的な保証を得て、意見を表明することである。",
    "checkpoints": [
      "合理的な保証(reasonable assurance)は高いが絶対ではない",
      "固有の限界(inherent limitations)の具体例を1つ以上挙げ、目標が「合理的な保証(reasonable assurance)を得て意見を表明する」ことだと説明できている"
    ]
  },
  {
    "id": 4,
    "category": "concept",
    "theme": "経営者の主張(management assertion)",
    "kind": "definition",
    "q": "監査における「アサーション（経営者の主張(management assertion)）」とは何か。財務諸表(financial statements)を分解する順番とともに説明してください。",
    "answer": "監査人は財務諸表(financial statements)を、一式の財務諸表（B/S・P/L・CF計算書・持分変動計算書と注記）→勘定科目(accounts)→アサーション(assertion)、の順に分解して検証する。アサーションは、勘定ごとに検証すべきポイントであり、経営者がその数字を載せた時点で利用者に対してしている主張である。売掛金(accounts receivable)なら「実在するか」「評価は妥当か」がアサーションになる。監査人にとって財務諸表は、経営者のアサーションの集合体である。",
    "checkpoints": [
      "一式の財務諸表(a complete set of financial statements)→勘定科目(accounts)→アサーション(assertion)、という分解を説明できている",
      "アサーション(assertion)が「勘定ごとの検証ポイント／経営者の主張(management assertion)」であることと、具体例を1つ言えている"
    ]
  },
  {
    "id": 5,
    "category": "concept",
    "theme": "職業的専門家としての判断(professional judgment)",
    "kind": "definition",
    "q": "職業的専門家としての判断(professional judgment)とは何か。なぜ監査基準だけでは足りないのか説明してください。",
    "answer": "職業的専門家としての判断(professional judgment)とは、監査人が訓練(training)、知識(knowledge)、経験(experience)に基づいて、自分で監査上の判断を下すことである。依頼人の環境は案件ごとに違い、監査基準が画一的な答えを用意していない場面が多い。そのとき監査人は、監査基準・会計基準・倫理基準を自分の専門性で解釈し、取るべき対応を決める。",
    "checkpoints": [
      "判断の根拠が訓練(training)・知識(knowledge)・経験(experience)である",
      "基準が画一的な答えを出さない場面で使う、という理由に触れている"
    ]
  },
  {
    "id": 6,
    "category": "concept",
    "theme": "職業的懐疑心(professional skepticism)",
    "kind": "meaning",
    "q": "職業的懐疑心(professional skepticism)とは何か。「疑ってかかる」との違いが分かるように説明してください。",
    "answer": "職業的懐疑心(professional skepticism)とは、証拠や説明を無批判に信じず、矛盾・異常・不正(fraud)の可能性を頭に置いて問い直す姿勢である。最初から経営者を詐欺師扱いすることではない。確認状や説明を「それだけで十分か」「別の説明があり得ないか」と検証する態度である。",
    "checkpoints": [
      "無批判に信じない／矛盾や不正(fraud)の可能性を置く、という中身を説明できている",
      "「最初から疑ってかかる」ことではない、という点に触れている"
    ]
  },
  {
    "id": 7,
    "category": "evidence",
    "theme": "重要性(materiality)のベンチマーク",
    "kind": "definition",
    "q": "財務諸表(financial statements)全体の重要性(materiality)は、どのように仮置きするか。ベンチマークの考え方で説明してください。",
    "answer": "監査人は財務諸表(financial statements)全体の重要性(materiality)を決める出発点として、何らかの指標（ベンチマーク）を使うことが多い。税引前利益、売上高、総資産などが候補になる。どれを使うかは職業的専門家としての判断(professional judgment)であり、利用者が注目する項目、企業の性質、業種、経済環境を見て選ぶ。選んだベンチマークに一定の割合を掛けて、全体の重要性を仮置きする。",
    "checkpoints": [
      "ベンチマークが全体重要性(materiality)の出発点である",
      "候補指標を1つ以上挙げ、選択は判断である点に触れている"
    ]
  },
  {
    "id": 8,
    "category": "evidence",
    "theme": "重要性(materiality)の見直しと実施重要性(performance materiality)",
    "kind": "why",
    "q": "計画時に決めた重要性(materiality)は、なぜ途中で見直すのか。実施重要性(performance materiality)とは何か、調書に何を残すかも含めて説明してください。",
    "answer": "計画段階の重要性(materiality)は暫定値である。新しい情報で、利用者の判断を動かす金額の見積りが変われば見直す。重要性を下げれば、手続の性質・時期・範囲(NET)を広げる。実施重要性(performance materiality)は、全体重要性より小さく取る金額で、見つけられなかった虚偽表示(misstatement)と未修正の虚偽表示の合計が全体重要性を超えるリスクを抑えるためのものである。調書には、全体重要性、特定の勘定や開示(disclosure)の重要性（使う場合）、実施重要性(performance materiality)、これらの見直しを残す。",
    "checkpoints": [
      "計画時は暫定で、見直しが手続のNETに影響する",
      "実施重要性(performance materiality)が全体より小さく取る取りこぼし防止用であることと、文書化に触れている"
    ]
  },
  {
    "id": 9,
    "category": "evidence",
    "theme": "不正(fraud)の態度・理由づけ(attitudes / rationalizations)",
    "kind": "meaning",
    "q": "不正な財務報告(fraudulent financial reporting)のリスクを見るとき、「態度・理由づけ(attitudes / rationalizations)」とは何を指すか。具体例を交えて説明してください。",
    "answer": "態度・理由づけ(attitudes / rationalizations)は、不正(fraud)の三角形(fraud triangle)の一辺で、「やってよい理由」を自分に許してしまう経営者の姿勢である。倫理を浸透させない、非財務の経営者が会計方針(accounting policies)や見積りに口を出す、株価や利益トレンドへの執着、既知の不備(deficiency)の放置、重要性(materiality)を盾にした際どい会計、などが兆候になる。",
    "checkpoints": [
      "態度・理由づけ(attitudes / rationalizations)が「やってよいと自分に許す姿勢」であること",
      "具体例を2つ以上挙げられている"
    ]
  },
  {
    "id": 10,
    "category": "control",
    "theme": "補完的統制(compensating control)",
    "kind": "definition",
    "q": "補完的統制(compensating control)とは何か。ある統制に不備(deficiency)があっても、すぐ最重度に分類しない理由を説明してください。",
    "answer": "ある内部統制(internal control)に不備(deficiency)があっても、別の統制がそのリスクを緩和していることがある。この「穴を埋める側」の統制を補完的統制(compensating control)と呼ぶ。不備の評価は、単体の穴だけでなく、補完の有無と有効性を見て、財務報告に残るリスクで判断する。補完が効いていれば、単独の不備ですぐ最重度にはしない。",
    "checkpoints": [
      "別の統制が不備(deficiency)のリスクを緩和する、という定義",
      "評価は補完を見てから行い、単独の穴ですぐ最重度にしない"
    ]
  },
  {
    "id": 11,
    "category": "reporting",
    "theme": "無限定意見(unmodified opinion)の報告書（非発行）",
    "kind": "definition",
    "q": "非発行会社(nonissuer)の無限定適正意見(unmodified opinion)の監査報告書に、必ず入る部品を順番に説明してください。",
    "answer": "非発行会社(nonissuer)の骨格は、表題(title)、宛先(addressee)、意見区分(opinion section)、意見の根拠(basis for opinion)区分、経営者の責任(management's responsibilities)、監査人の責任(auditor's responsibilities)、である。根拠区分には、GAASへの準拠、独立性(independence)、十分かつ適切な監査証拠(sufficient appropriate audit evidence)が入る。CAMは発行会社（PCAOB）の話であり、この骨格には乗らない。KAMは非発行会社(nonissuer)では依頼されたときだけである。",
    "checkpoints": [
      "表題(title)→宛先(addressee)→意見→根拠→経営者の責任(management's responsibilities)→監査人の責任(auditor's responsibilities)、の順を言えている",
      "根拠区分にGAAS準拠・独立性(independence)・十分かつ適切な証拠が入ること、CAMが非発行の必須部品ではないことに触れている"
    ]
  },
  {
    "id": 12,
    "category": "reporting",
    "theme": "継続企業（非発行）",
    "kind": "definition",
    "q": "非発行会社(nonissuer)で、継続企業(going concern)の前提に重大な疑念(substantial doubt)があり、経営者の対応策でも疑念が消えないとき、監査報告書に何を書くか説明してください。",
    "answer": "意見は無限定(unmodified)のまま、意見の根拠(basis for opinion)の直後に、継続企業(going concern)についての独立した区分(separate section)を置く。見出しは「継続企業として存続する能力に対する重大な疑念(substantial doubt)」である。そこに、疑念を生じさせた事象と注記への参照、重大な疑念が存在する旨、経営者の対応策の注記への参照、この事項で意見は修正されていない旨を書く。これは追記情報（EOM）ではない。疑念が対応策で消えたときは、この独立区分(separate section)は置かず、注記への注意喚起として任意のEOMを置けるだけである。発行会社(issuer)は、意見区分(opinion section)の直後の説明段落(explanatory paragraph)であり、EOMでもCAMでもない。",
    "checkpoints": [
      "疑念が残るときは根拠の直後の独立区分(separate section)で、意見は修正しない",
      "EOMではないこと、疑念が消えたときは独立区分(separate section)を置かないことに触れている"
    ]
  },
  {
    "id": 13,
    "category": "reporting",
    "theme": "GAAP逸脱の意見",
    "kind": "why",
    "q": "十分かつ適切な証拠を得たうえでGAAPからの逸脱があるとき、限定意見(qualified opinion)と不適正意見(adverse opinion)は何で分かれるか説明してください。",
    "answer": "GAAPからの逸脱とは、財務諸表(financial statements)に重要な虚偽表示(material misstatement)がある状態である。証拠は足りている。虚偽表示(misstatement)が重要だが広範(pervasive)ではないなら限定意見(qualified opinion)、重要かつ広範なら不適正意見(adverse opinion)である。分ける軸は証拠の不足ではなく、歪みの広がりである。",
    "checkpoints": [
      "前提が「証拠は足りている／中身は見えた」である",
      "限定＝重要だが広範(pervasive)でない、不適正＝重要かつ広範"
    ]
  },
  {
    "id": 14,
    "category": "reporting",
    "theme": "範囲の制約(scope limitation)の意見",
    "kind": "why",
    "q": "範囲の制約(scope limitation)があるとき、無限定(unmodified)・限定・意見差控(disclaimer of opinion)は何で分かれるか。GAAP逸脱との着地の違いも説明してください。",
    "answer": "範囲の制約(scope limitation)は、十分かつ適切な証拠が取れない状態である。重要でなければ無限定(unmodified)のままである。重要だが広範(pervasive)でなければ限定意見(qualified opinion)、重要かつ広範なら意見差控(disclaimer of opinion)である。GAAP逸脱は「見えたが歪んでいる」ので先は不適正、範囲の制約は「十分に見られなかった」ので先は差控、と着地が違う。",
    "checkpoints": [
      "重要でない制約は無限定(unmodified)、重要だが広範(pervasive)でないなら限定、重要かつ広範なら差控",
      "GAAP逸脱の先は不適正、範囲制約の先は差控、と対比できている"
    ]
  },
  {
    "id": 15,
    "category": "reporting",
    "theme": "意見の4類型（地図）",
    "kind": "meaning",
    "q": "無限定(unmodified)・限定・不適正・意見差控(disclaimer of opinion)の4つを、「証拠は足りているか」と「広範(pervasive)か」の2軸で説明してください。重要でない場合も含めてください。",
    "answer": "重要でなければ、歪みも見えなさも無限定(unmodified)のままである。重要で、証拠が足りて歪みがなければ無限定。証拠は足りているが歪みがあり、広範(pervasive)でなければ限定、広範なら不適正。証拠が足りず、見えなさが広範でなければ限定、広範なら意見差控(disclaimer of opinion)。限定は、GAAP逸脱ルートでも範囲制約ルートでも出る中間地点である。",
    "checkpoints": [
      "4類型を、証拠の有無と広範(pervasive)さの2軸で言えている",
      "重要でない場合は無限定(unmodified)であることと、限定が2ルートから出ることに触れている"
    ]
  },
  {
    "id": 16,
    "category": "reporting",
    "theme": "特別目的フレームワーク(special purpose framework)",
    "kind": "definition",
    "q": "現金主義など、GAAP以外の包括的な枠組みで作られた財務諸表(financial statements)を監査するとき、報告書で必ず伝えることは何か。",
    "answer": "意見区分(opinion section)では、その特別目的フレームワーク(special purpose framework)に基づく財務諸表(financial statements)の名称で対象を特定する。根拠のあとに追記情報(emphasis-of-matter)を置き、GAAP以外の包括的な会計の基礎であること、その基礎を説明した注記への参照、この事項で意見は修正されていないことを書く。読み手がGAAPの財務諸表だと思い込まないための表示である。",
    "checkpoints": [
      "追記情報(emphasis-of-matter)で「GAAP以外の基礎」だと明示する",
      "注記への参照と「意見は修正されない」旨に触れている"
    ]
  },
  {
    "id": 17,
    "category": "control",
    "theme": "内部統制(internal control)の5要素",
    "kind": "definition",
    "q": "COSOの内部統制(internal control)の5つの構成要素を、それぞれ一言で説明してください。",
    "answer": "5つの構成要素が揃って機能して、はじめて全体として適切と見なされる。(1)統制環境(control environment): 風土と規律の土台。(2)リスク評価: 目的達成を阻むリスクを識別し、扱いを決める。(3)情報と伝達(information and communication): 責任を果たせる形とタイミングで情報をやり取りする。(4)統制活動(control activities): 指示が実行されるための方針と手続。(5)監視活動(monitoring activities): 運用の質を継続的に評価する。",
    "checkpoints": [
      "5要素を漏れなく挙げられている",
      "各要素を自分の言葉で一言ずつ言えている"
    ]
  },
  {
    "id": 18,
    "category": "control",
    "theme": "統制環境(control environment)",
    "kind": "why",
    "q": "5要素のうち統制環境(control environment)が「最も重要」とされるのはなぜか説明してください。",
    "answer": "財務報告の重要な虚偽表示(material misstatement)は、経営者による無効化(management override)や黙認で起きることが多い。統制環境(control environment)は他のすべての要素の土台であり、ここが崩れると残りの統制も形だけになる。不正(fraud)や誤謬(error)の予防・発見の一次責任は、経営者とガバナンス責任者(those charged with governance)にある。",
    "checkpoints": [
      "経営者の無効化(management override)・黙認が虚偽表示(misstatement)の温床である",
      "統制環境(control environment)が他要素の土台であることと、一次責任が経営者・ガバナンス責任者(those charged with governance)にあることに触れている"
    ]
  },
  {
    "id": 19,
    "category": "control",
    "theme": "監視活動(monitoring activities)",
    "kind": "meaning",
    "q": "COSOの監視活動(monitoring activities)は、何を確かめて、不備(deficiency)をどう扱うか説明してください。",
    "answer": "監視活動(monitoring activities)は、内部統制(internal control)の各要素が存在し、機能していることを確かめる評価である。日常的な評価と独立した評価を組み合わせる。不備(deficiency)が見つかったら適時に評価し、是正する責任を持つ上級経営者や取締役会(board of directors)へ伝え、是正そのものも追う。",
    "checkpoints": [
      "目的が「構成要素が存在し機能していることの確認」である",
      "日常的評価と独立的評価を組み合わせ、不備(deficiency)は是正責任者へ伝え是正も追う"
    ]
  },
  {
    "id": 20,
    "category": "evidence",
    "theme": "証拠はアサーション(assertion)ごと",
    "kind": "meaning",
    "q": "監査人は、なぜ勘定の数字を直接「正しい／間違い」と判定せず、アサーション(assertion)ごとに証拠を取るのか説明してください。",
    "answer": "目標は、財務諸表(financial statements)全体に重要な虚偽表示(material misstatement)がないことについて、十分かつ適切な監査証拠(sufficient appropriate audit evidence)を得ることである。そのために勘定をアサーション(assertion)に分ける。売掛の実在性(existence)なら確認、評価なら貸倒引当(allowance for doubtful accounts)の検討、というように主張ごとに手続が変わる。個別の主張の積み上げとして、全体の意見に至る。",
    "checkpoints": [
      "目標が十分かつ適切な証拠を得ることである",
      "アサーション(assertion)ごとに手続が変わり、その積み上げが全体意見になる"
    ]
  },
  {
    "id": 21,
    "category": "control",
    "theme": "ICFRの不備(deficiency)の伝達",
    "kind": "definition",
    "q": "公開会社(public company)のICFR監査で見つけた不備(deficiency)は、誰に・何を・いつ伝えるか。重要な欠陥(material weakness)、開示すべき重要な不備(significant deficiency)、その他の不備に分けて説明してください。開示すべき重要な不備は、監査報告書に書く話ではありません。",
    "answer": "識別した不備(deficiency)は、書面で経営者に伝える。開示すべき重要な不備(significant deficiency)と重要な欠陥(material weakness)は、書面で監査委員会(audit committee)にも伝え、報告書の発行前に行う。開示すべき重要な不備は「報告書に載せる不備」ではなく、委員会へ書面で伝える側の話である。重要な欠陥は経営者にも委員会にも伝え、ICFR報告書では不適正意見(adverse opinion)になる。その他の不備は、すべてを探す義務はないが、気づいたものは経営者へ書面で伝え、委員会には「経営者に伝えた」と知らせる。宛先が一段ずつ上がる、という覚え方はしない。",
    "checkpoints": [
      "不備(deficiency)は経営者へ書面、SDとMWは監査委員会(audit committee)へ発行前書面",
      "SDは報告書に書かない／MWはICFR報告書で不適正、その他は委員会に「伝えた」と知らせる"
    ]
  },
  {
    "id": 22,
    "category": "reporting",
    "theme": "結合報告と分離報告",
    "kind": "definition",
    "q": "公開会社(public company)の統合監査(integrated audit)で、財務諸表監査(financial statement audit)とICFR監査の報告書を分けるとき、必ず入れなければならない相互参照は何か。",
    "answer": "分離する場合、財務諸表監査(financial statement audit)の報告書にICFR監査への説明段落(explanatory paragraph)を入れ、ICFR監査の報告書にも財務諸表監査への説明段落を入れる。PCAOB基準に従って他方を監査したこと、日付、意見の種類に触れる。両報告書の日付は同じにする。結合報告書(combined report)を選んだ場合、この相互参照は不要である。",
    "checkpoints": [
      "分離時は双方の報告書に説明段落(explanatory paragraph)で相互参照する",
      "日付を揃えること、結合を選んだ場合は相互参照が不要であることに触れている"
    ]
  },
  {
    "id": 23,
    "category": "control",
    "theme": "ICFRの後発事象(subsequent events)",
    "kind": "why",
    "q": "公開会社(public company)のICFR監査で、評価日時点の有効性を大きく損なう後発事象(subsequent events)を知った場合、意見はどうなるか。影響が測れない場合と、評価日後に起きた事象も含めて説明してください。",
    "answer": "評価日時点の有効性に対して重要かつ不利な影響がある後発事象(subsequent events)を知っているなら、内部統制(internal control)の有効性について不適正意見(adverse opinion)を出す。その影響を判断できないなら意見を差し控える。評価日時点には存在せず、その後に起きた重要な事象については、意見を変えるのではなく説明区分(explanatory paragraph)を足す。",
    "checkpoints": [
      "評価日の有効性を損なうなら不適正、影響が測れないなら差控",
      "評価日後に起きた事象は説明区分(explanatory paragraph)"
    ]
  },
  {
    "id": 24,
    "category": "evidence",
    "theme": "発行後の欠落手続(omitted procedures)",
    "kind": "why",
    "q": "監査報告書を出したあとで、本来やるべき手続が抜けていたと分かったとき、監査人は何をするか。原則の「もう見ない」との関係で説明してください。",
    "answer": "原則として、報告書日のあとに手続を続けたり、作業を遡って見直したりする責任はない。ただし、現場当時に必要だった手続の欠落が分かった場合は、まずその手続の重要性(materiality)を評価する。意見に影響し得るなら、その手続または代替手続(alternative procedures)を速やかに実施する。実施できないときは、報告書に依拠(reliance)している相手への対応について弁護士に相談する。",
    "checkpoints": [
      "原則は発行後に遡及レビューしない。まず欠落手続(omitted procedures)の重要性(materiality)を評価する",
      "意見に影響するなら実施または代替、できなければ弁護士"
    ]
  },
  {
    "id": 25,
    "category": "attestation",
    "theme": "レビュー(review)・調製(compilation)・作成",
    "kind": "definition",
    "q": "レビュー(review)、調製(compilation)、作成(preparation)の違いを、保証・独立性(independence)・報告書の3点で説明してください。",
    "answer": "レビュー(review)は質問と分析的手続(analytical procedures)で限定的保証(limited assurance)を与え、結論を報告書に書く。独立性(independence)は必須で、独立でなければレビューできない。調製(compilation)は保証なし、報告書あり。独立性は不要である。独立でないときは報告書でその旨を開示(disclosure)する。作成は保証なし、報告書なし、独立性も不要である。独立が必須なのは監査とレビューである。",
    "checkpoints": [
      "レビュー(review)＝限定的保証(limited assurance)＋報告書＋独立必須",
      "調製(compilation)＝保証なし＋報告書あり＋独立不要（独立でないときは開示(disclosure)）。作成＝保証なし＋報告書なし＋独立不要"
    ]
  },
  {
    "id": 26,
    "category": "attestation",
    "theme": "保証の階段",
    "kind": "meaning",
    "q": "監査とレビュー(review)は、どちらも「何か言う」業務なのに、言い方が違う。何が違うのか説明してください。",
    "answer": "監査は合理的な保証(reasonable assurance)を得て、重要な虚偽表示(material misstatement)がないかどうかについて意見を表明する。レビュー(review)は限定的な保証しか取らず、重要な修正が必要だと気づいた点があるかどうかについて結論を述べる。保証の厚みが違うので、言い切りの強さも違う。",
    "checkpoints": [
      "監査＝合理的保証＋意見",
      "レビュー(review)＝限定的保証(limited assurance)＋結論"
    ]
  },
  {
    "id": 27,
    "category": "attestation",
    "theme": "証明業務(attest engagement)の組合せ",
    "kind": "definition",
    "q": "予測財務諸表(prospective financial statements)とコンプライアンス(compliance)に、レビュー(review)業務ができないのはなぜか説明してください。",
    "answer": "SSAEは対象ごとに、実施(examination)・レビュー(review)・AUP・調製(compilation)のどれが許されるかを決めている。予測財務諸表(prospective financial statements)とコンプライアンス(compliance)には、レビュー（限定的保証(limited assurance)）が基準上できない。将来情報や法令遵守という対象の性質に、レビューの保証が乗らないからである。実施(examination)とAUPはどちらも可能なことが多い。",
    "checkpoints": [
      "予測財務諸表(prospective financial statements)とコンプライアンス(compliance)はレビュー(review)不可",
      "理由が「対象の性質に限定的保証(limited assurance)が乗らない」であること"
    ]
  },
  {
    "id": 28,
    "category": "attestation",
    "theme": "予測とプロジェクション",
    "kind": "why",
    "q": "Financial forecast と financial projection は何が違うか。一般使用(general use)できるかどうかも含めて説明してください。",
    "answer": "どちらも将来の財政状態・業績・キャッシュフローを示す。forecast は責任者の最善の見積り(best estimate)に基づく「いちばんありそうな姿」で、一般使用(general use)にも限定使用(limited use)にも使える。projection は1つ以上の仮定(one or more hypothetical assumptions)を置いた「もしこうなったら」であり、常に限定使用で、利用制限(use restriction)が付く。一般使用できるのは forecast だけである。",
    "checkpoints": [
      "forecast＝最善の見積り(best estimate)、projection＝仮定",
      "一般使用(general use)できるのは forecast だけ。projection は常に限定使用(limited use)"
    ]
  },
  {
    "id": 29,
    "category": "control",
    "theme": "アクセス統制",
    "kind": "definition",
    "q": "システムへのアクセス統制を、物理的統制(physical controls)と論理的統制(logical controls)に分けて説明してください。論理的統制の3段階も含めてください。",
    "answer": "物理的統制(physical controls)は、機器やデータセンターへの立ち入りを制限する。論理的統制(logical controls)は、システム上のデータやネットワークへのアクセスを制限する。論理的統制は、識別(identification: 誰かを名乗る)、認証(authentication: 本人か確かめる)、承認(authorization: 何をしてよいかを付ける)の3段階で組む。",
    "checkpoints": [
      "物理＝場所・機器、論理＝データ・システム",
      "識別(identification)・認証(authentication)・承認(authorization)の3段階を説明できている"
    ]
  },
  {
    "id": 30,
    "category": "evidence",
    "theme": "サンプリングリスク(sampling risk)",
    "kind": "definition",
    "q": "サンプリングリスク(sampling risk)とノンサンプリングリスク(nonsampling risk)の違いは何か説明してください。",
    "answer": "サンプリングリスク(sampling risk)は、母集団の一部だけを見たせいで、全部を見たら出たはずの結論と違う結論を出してしまうリスクである。ノンサンプリングリスク(nonsampling risk)は、標本の大きさとは関係ない失敗で、手続の選び方や証拠の読み違いである。標本を増やしても、見る目がずれていればノンサンプリングリスクは残る。",
    "checkpoints": [
      "サンプリングリスク(sampling risk)が「一部しか見ないことによる結論のずれ」である",
      "ノンサンプリングは手続や読みの誤りで、標本を増やしても消えない"
    ]
  },
  {
    "id": 31,
    "category": "evidence",
    "theme": "PPSの投影計算",
    "kind": "why",
    "q": "PPSサンプリングで虚偽表示(misstatement)を母集団に投影するとき、簿価が抽出間隔(sampling interval)より小さい場合と大きい場合で計算が変わるのはなぜか。",
    "answer": "見つかったずれは、差÷簿価で汚染率(tainting)を出す。簿価が抽出間隔(sampling interval)より小さい項目は、その間隔の代表として選ばれているので、汚染率×抽出間隔を予測虚偽表示(projected misstatement)にする。簿価が間隔以上の項目は、すでに単独で必ず選ばれているので、実額の差をそのまま予測虚偽表示にする。大きい項目をさらに間隔倍すると、同じずれを二重に膨らませる。",
    "checkpoints": [
      "簿価＜間隔なら汚染率(tainting)×間隔、簿価≧間隔なら実額差",
      "間隔以上は単独抽出だから実額のまま、という理由"
    ]
  },
  {
    "id": 32,
    "category": "concept",
    "theme": "監査の固有の限界(inherent limitations)",
    "kind": "meaning",
    "q": "内部統制(internal control)が整備されていても、監査人が「これで十分」と言い切れない理由を説明してください。",
    "answer": "内部統制(internal control)にも固有の限界(inherent limitations)がある。人の誤り、共謀(collusion)、経営者による無効化(management override)、費用対効果(cost-benefit)で統制を薄くする判断、である。監査側にもサンプリングや見積りの限界がある。だから「内部統制を理解した」「試査(tests of details)をした」は、重要な虚偽表示(material misstatement)がゼロであることの証明にはならない。",
    "checkpoints": [
      "内部統制(internal control)の限界を1つ以上挙げられている",
      "監査側の限界にも触れ、絶対的保証にはならないと着地している"
    ]
  },
  {
    "id": 33,
    "category": "reporting",
    "theme": "CAM",
    "kind": "definition",
    "q": "Critical Audit Matters(CAM)とは何か。通常の追記情報(emphasis-of-matter)と何が違うか。すべての公開会社(public company)に載るかも含めて説明してください。",
    "answer": "CAMは、監査委員会(audit committee)に伝えた（または伝えるべき）事項のうち、重要な勘定または開示(disclosure)に関係し、特に困難・主観的・複雑な判断を要した事項である。発行会社(issuer)のPCAOB報告書に載る欄で、利用者への注意喚起（EOM）ではなく、監査人がどこで一番苦労したかを透明にする。意見の修正ではない。新興成長企業(emerging growth company)など、CAM義務の対象外もある。すべての発行会社に必ず載るわけではない。",
    "checkpoints": [
      "監査委員会(audit committee)に伝えた事項で、重要な勘定・開示(disclosure)に関係し、特に難しい判断を要したもの",
      "意見の修正でもEOMでもなく、すべての発行会社(issuer)の必須ではない"
    ]
  },
  {
    "id": 34,
    "category": "concept",
    "theme": "二重責任の原則",
    "kind": "meaning",
    "q": "財務諸表(financial statements)は経営者が作り、監査人は意見を出す。この役割分担が崩れると、何が問題になるか説明してください。",
    "answer": "経営者はGAAPに従って財務諸表(financial statements)を作成し、内部統制(internal control)を整備する。監査人は監査基準に従ってその表示について意見を出す。監査人が作成まで肩代わりすると、自分の作った数字に自分で意見を出すことになり、独立性(independence)も保証の意味も壊れる。報告書の責任区分が分かれているのは、この分担を利用者に見せるためである。",
    "checkpoints": [
      "作成は経営者、意見は監査人",
      "監査人が作成に踏み込むと独立性(independence)・保証の意味が壊れる"
    ]
  },
  {
    "id": 35,
    "category": "evidence",
    "theme": "十分かつ適切な証拠",
    "kind": "definition",
    "q": "監査証拠の「十分性(sufficiency)」と「適切性(appropriateness)」は何が違うか説明してください。",
    "answer": "十分性(sufficiency)は量の話である。リスクが高いほど、より多くの証拠が要る。適切性(appropriateness)は質の話で、適合性(relevance)と証明力(reliability)に分かれる。量だけ増やしても、関係ない証拠や弱い証拠では意見の根拠(basis for opinion)にならない。",
    "checkpoints": [
      "十分性(sufficiency)＝量、適切性(appropriateness)＝質（適合性(relevance)＋証明力(reliability)）",
      "量だけ増やしても質が弱いと足りない"
    ]
  },
  {
    "id": 36,
    "category": "control",
    "theme": "不備(deficiency)の3段階",
    "kind": "definition",
    "q": "内部統制(internal control)の不備(deficiency)、開示すべき重要な不備(significant deficiency)、重要な欠陥(material weakness)の違いは何か。財務報告への影響で説明してください。開示すべき重要な不備は、監査報告書に書く分類ではありません。",
    "answer": "不備(deficiency)は、誤謬(error)や不正(fraud)を適時に防止・発見できない設計または運用上の穴である。開示すべき重要な不備(significant deficiency)は、ガバナンス責任者(those charged with governance)の注意に値するほど重要な穴、または穴の組み合わせである。報告書に載せる話ではない。重要な欠陥(material weakness)は、重要な虚偽表示(material misstatement)を防止・発見できない合理的な可能性(reasonable possibility)がある穴である。ICFRなら、重要な欠陥は報告書で不適正になる。差は宛先の一段昇格ではなく、深刻さである。",
    "checkpoints": [
      "3段階を、深刻さ（重要な虚偽表示(material misstatement)を止められない合理的可能性）で分けられている",
      "開示すべき重要な不備(significant deficiency)は報告書に書かない。重要な欠陥(material weakness)はICFRなら報告書に乗る"
    ]
  },
  {
    "id": 37,
    "category": "ethics",
    "theme": "covered member",
    "kind": "meaning",
    "q": "AICPAの独立性(independence)で、なぜ「本人が監査していない」だけでは足りないのか。covered member の発想で説明してください。",
    "answer": "独立性(independence)は、意見を出す個人だけでなく、その人と経済的・身分的に近い範囲（covered member）まで見る。本人が現場に出ていなくても、同じ事務所の近い立場、配偶者、一定の投資や借入があれば、外見上の独立性(independence in appearance)が壊れる。証明業務(attest engagement)に対して独立でなければ、その業務を引き受けること自体が問題になる。",
    "checkpoints": [
      "独立性(independence)の範囲が本人以外（covered member）に及ぶ",
      "外見上の独立性(independence in appearance)も見ること"
    ]
  },
  {
    "id": 38,
    "category": "evidence",
    "theme": "監査データ分析(audit data analytics)",
    "kind": "definition",
    "q": "監査データ分析(ADA)とは何か。従来の試査(tests of details)と何が違うかを説明してください。",
    "answer": "監査データ分析(audit data analytics)は、会計データや関連データから傾向・異常・関係を見て、リスク評価や実証手続(substantive procedures)に使う手法である。試査(tests of details)が一部を深く見るのに対し、ADAは母集団の全体や大規模なデータから外れ値を拾いやすい。分析結果そのものが意見の根拠(basis for opinion)になるわけではなく、異常のあとに何を追加で確かめるかが残る。",
    "checkpoints": [
      "ADAがデータから傾向や異常を見る手法である",
      "試査（一部）との違いと、異常のあとに追加の確かめが残ることに触れている"
    ]
  },
  {
    "id": 39,
    "category": "reporting",
    "theme": "不正(fraud)を見逃すリスク",
    "kind": "why",
    "q": "監査報告書は、なぜ「不正(fraud)による重要な虚偽表示(material misstatement)を見逃すリスクは、誤謬(error)より高い」と書くのか説明してください。",
    "answer": "不正(fraud)は隠蔽(concealment)・共謀(collusion)・偽造を伴うことが多く、誤謬(error)のように「うっかり」では残らない。同じ手続でも、不正を見逃すリスクは誤謬より高い。これは監査人が不正に無関心だという意味ではなく、固有の発見可能性の差を利用者に伝える文章である。",
    "checkpoints": [
      "不正(fraud)が隠蔽(concealment)・共謀(collusion)を伴い、誤謬(error)より発見しにくい",
      "無関心の宣言ではなく発見可能性の差である"
    ]
  },
  {
    "id": 40,
    "category": "concept",
    "theme": "重要性(materiality)の意味",
    "kind": "meaning",
    "q": "監査でいう「重要」とは、金額が大きいことと同じか。利用者の判断を軸に説明してください。",
    "answer": "重要とは、その虚偽表示(misstatement)が単独または合計で、合理的な利用者の判断を変える実質的な見込み(substantial likelihood)があることである。金額の大きさは手がかりだが、質的(qualitative)な性質でも重要になり得る。すべての誤りがゼロだと宣言しているのではなく、利用者の判断を動かす水準で適正だと言っている。",
    "checkpoints": [
      "重要性(materiality)の軸が「利用者の判断を動かすか」である",
      "金額だけでなく質的(qualitative)な性質もある"
    ]
  },
  {
    "id": 41,
    "category": "control",
    "theme": "現金収入プロセス",
    "kind": "meaning",
    "q": "現金収入の内部統制(internal control)を見るとき、監査人が特に気にする「ずれる場所」はどこか説明してください。",
    "answer": "現金収入は、入金の記録、実際の現金・小切手、得意先元帳の消込が一致して初めて完結する。ずれる典型は、入金を着服して別の得意先の入金で穴を埋めるラッピング(lapping)、期末の口座間移動で残高を水増しするカイティング(kiting)である。記録と保管と照合が同じ人に寄ると、このずれを一人で完結できる。",
    "checkpoints": [
      "記録・実在・消込の一致が要点である",
      "ラッピング(lapping)またはカイティング(kiting)など具体的なずれ方に触れている"
    ]
  },
  {
    "id": 42,
    "category": "attestation",
    "theme": "政府・コンプライアンス(compliance)監査",
    "kind": "definition",
    "q": "財務諸表監査(financial statement audit)と、政府プログラムのコンプライアンス(compliance)監査は、何を「適正」の対象にしているかがどう違うか説明してください。",
    "answer": "財務諸表監査(financial statement audit)の対象は、適用される財務報告の枠組み(applicable financial reporting framework)に対する表示の適正である。政府プログラムやコンプライアンス(compliance)の業務は、法令・契約・プログラム要件への準拠を対象にする。同じ「監査」でも、ものさしが財務報告の枠組みなのか法令なのかで、手続も報告書の部品も変わる。",
    "checkpoints": [
      "財務諸表監査(financial statement audit)のものはしが財務報告の枠組みである",
      "コンプライアンス(compliance)業務のものはしが法令・プログラム要件である"
    ]
  },
  {
    "id": 43,
    "category": "evidence",
    "theme": "経営者確認書(written representations)",
    "kind": "why",
    "q": "なぜ監査人は、手続を一通りやったあとに、さらに経営者確認書(written representations)を取るのか。中核の確認が取れないときの意見も説明してください。",
    "answer": "経営者確認書(written representations)は、経営者が自分の責任と、監査人に伝えた情報の完全性を書面で引き受ける文書である。承認の記録であり、証拠の主軸にはならない。作成責任や情報の完全性など中核の書面確認が取れない、または経営者の誠実性(integrity)に疑義があるときは、意見差控(disclaimer of opinion)または辞任(withdrawal)である。中核そのものの拒否を限定で済ませない。限定は、個別の確認の欠落が広範(pervasive)でないときに限る。",
    "checkpoints": [
      "確認書が責任と情報の完全性を引き受ける文書で、主証拠にはならない",
      "中核の確認書が取れないときは差控または辞任(withdrawal)"
    ]
  },
  {
    "id": 44,
    "category": "reporting",
    "theme": "比較情報と前任監査人(predecessor auditor)",
    "kind": "definition",
    "q": "比較財務諸表(comparative financial statements)を出す会社で、前期は前任監査人(predecessor auditor)が見ているとき、今期の監査人は報告書で何を明らかにするか。",
    "answer": "今期の監査人は、前期について自分が監査したのか、前任が監査したのかを混同させない。前任の意見の種類と日付を示し、自分が前期に責任を負っていないことを読者に分からせる。比較情報が並んでいることと、責任の範囲は別である。",
    "checkpoints": [
      "前期の意見の主体（自分か前任か）を明示する",
      "前任の意見の種類と日付に触れる"
    ]
  },
  {
    "id": 45,
    "category": "control",
    "theme": "SOXと監査委員会(audit committee)",
    "kind": "meaning",
    "q": "SOX以降、公開会社(public company)の監査で監査委員会(audit committee)が前面に出るのはなぜか説明してください。",
    "answer": "SOXは、不正な財務報告(fraudulent financial reporting)を経営者の行動の問題として捉え、監査の依頼主を経営者から監査委員会(audit committee)側へ移した。外部監査人(external auditor)の選任・報酬・独立性(independence)、内部通報、ICFRの責任が委員会に寄る。不備(deficiency)を委員会に書面で出すのも、経営者だけに伝えて終わらせないためである。",
    "checkpoints": [
      "依頼主・監督が経営者から監査委員会(audit committee)へ移った",
      "不備(deficiency)の伝達先が委員会である理由に触れている"
    ]
  },
  {
    "id": 46,
    "category": "reporting",
    "theme": "断片的意見(piecemeal opinion)の禁止",
    "kind": "why",
    "q": "財務諸表(financial statements)全体について意見を差し控えたあと、同じ報告書で流動資産だけ「適正に表示されている」と書いてよいか。なぜそうなるか説明してください。",
    "answer": "同じ報告書には書いてはいけない。全体の差控や不適正のあとに、特定の勘定だけ適正だと書くことを断片的意見(piecemeal opinion)と呼ぶ。読み手は全体意見を打ち消されたように受け取る。禁止は同一報告書での断片的意見である。別契約で特定の要素だけを報告する業務はあり得るが、その場合も全体意見を覆い隠してはならない。",
    "checkpoints": [
      "同一報告書での断片的意見(piecemeal opinion)は禁止で、全体意見を打ち消す恐れがある",
      "別契約の特定要素報告まで全面禁止ではないが、全体意見を覆い隠してはならない"
    ]
  },
  {
    "id": 47,
    "category": "concept",
    "theme": "引受け(acceptance)前の前任照会",
    "kind": "meaning",
    "q": "監査を引き受ける前に、後任は前任に何を聞くのか。何を聞かないのかも含めて説明してください。",
    "answer": "引受け(acceptance)前の照会の主目的は、この依頼人を引き受けてよいかを判断することである。前任には、監査人変更の理由、経営者の誠実性(integrity)、前任との意見の対立、不正(fraud)や違法行為の兆候など、引受けの可否に効く情報を聞く。後発事象(subsequent events)についての前任の意見や、GAAPの一貫性の総評価を前任から丸ごと受け取るのが主目的ではない。前任が答えるには依頼人の許可が要り、許可が出ないこと自体が材料になる。",
    "checkpoints": [
      "主目的が引受け(acceptance)の可否で、変更理由・誠実性(integrity)などに触れている",
      "後発事象(subsequent events)の意見やGAAP一貫性の全評価を前任に求めるのが主目的ではない"
    ]
  },
  {
    "id": 48,
    "category": "concept",
    "theme": "監査プログラム(audit program)の目標",
    "kind": "why",
    "q": "書面の監査プログラム(audit program)を作るとき、個別の監査目標は何に結びつけて立てるか説明してください。",
    "answer": "個別の監査目標は、財務諸表(financial statements)のアサーション(assertion)に結びつけて立てる。主張が先で、手続は後である。実施時期、費用対効果(cost-benefit)、使う技法は手段であって、プログラムの出発点ではない。",
    "checkpoints": [
      "目標の起点が財務諸表(financial statements)アサーション(assertion)である",
      "時期・費用・技法は手段であって出発点ではない"
    ]
  },
  {
    "id": 49,
    "category": "control",
    "theme": "計画時の統制理解",
    "kind": "definition",
    "q": "計画段階で内部統制(internal control)を「理解する」とは、どこまでを指すか。運用の有効性(operating effectiveness)テストとの違いで説明してください。",
    "answer": "計画時の理解は、統制のデザイン(design)が妥当かと、実際に実装(implementation)されているかまでである。運用の有効性(operating effectiveness)のテストは、その統制が期間を通じて意図どおり動いているかを見る別段階で、依拠(reliance)するために行う。理解したことと、依拠できることは同じではない。",
    "checkpoints": [
      "計画時はデザイン(design)と実装(implementation)まで",
      "運用の有効性(operating effectiveness)テストは別段階で、理解と依拠(reliance)は違う"
    ]
  },
  {
    "id": 50,
    "category": "concept",
    "theme": "リスク評価の前後",
    "kind": "why",
    "q": "重要な虚偽表示(material misstatement)リスク(risk of material misstatement)を評価した「あと」に設計するのは、どの手続か説明してください。",
    "answer": "リスク評価手続(risk assessment procedures)は、リスクを知るために先に行う。評価が終わったあとに設計するのは、そのリスクへの対応、つまり統制テスト(tests of controls)と実証手続(substantive procedures)である。リスクの高さと種類が、手続の性質・時期・範囲(nature, timing, and extent)を決める。",
    "checkpoints": [
      "評価のあとに設計するのは統制テスト(tests of controls)と実証手続(substantive procedures)",
      "リスク評価手続(risk assessment procedures)は評価の前に行う"
    ]
  },
  {
    "id": 51,
    "category": "evidence",
    "theme": "実在と網羅の方向",
    "kind": "meaning",
    "q": "同じ勘定でも、実在性(existence)のテストと網羅性(completeness)のテストで辿る方向が逆になるのはなぜか説明してください。",
    "answer": "実在性(existence)・発生(occurrence)は「帳簿に載っているものが本物か」を見るので、帳簿から支持書類(supporting documents)や現物へ辿る。網羅性(completeness)は「本物のものが帳簿から漏れていないか」を見るので、源泉書類(source documents)や現物から帳簿へ辿る。方向を逆にすると、別のアサーション(assertion)をテストしていることになる。売掛の確認は実在、出荷記録から売上帳へのトレースは網羅、である。",
    "checkpoints": [
      "実在＝帳簿→証拠、網羅＝証拠→帳簿",
      "方向を間違えると別のアサーション(assertion)になる"
    ]
  },
  {
    "id": 52,
    "category": "control",
    "theme": "小切手署名の分掌",
    "kind": "why",
    "q": "小切手に署名する人に、買掛の記録や支払の根拠書類を触らせてはいけないのはなぜか説明してください。",
    "answer": "署名は「払ってよい」という最後の承認である。同じ人が根拠書類を用意し、買掛を消し、小切手を手元に戻せるようにすると、架空の支払を一人で完結できる。署名者は、署名のあと小切手を郵送に回す側に置き、記録や書類の保管からは切り離す。",
    "checkpoints": [
      "署名者が記録や根拠書類を兼ねると架空支払が一人で完結する",
      "署名後は郵送側に置き、記録・保管から離す"
    ]
  },
  {
    "id": 53,
    "category": "control",
    "theme": "借入の承認",
    "kind": "meaning",
    "q": "借入金のように金額が大きく回数の少ない取引で、いちばん効く内部統制(internal control)は何か説明してください。",
    "answer": "頻度が低く金額が大きい取引は、日常の入力チェックより、誰が借りることを決めたかが効く。取締役会(board of directors)などガバナンスによる事前の承認が中核になる。小さな反復取引なら職務分掌(segregation of duties)と照合が主役だが、借入は決裁の場所を見に行く。",
    "checkpoints": [
      "取締役会(board of directors)などによる借入の承認が中核",
      "金額大・頻度低では日常チェックより決裁が効く"
    ]
  },
  {
    "id": 54,
    "category": "evidence",
    "theme": "会計上の見積り",
    "kind": "why",
    "q": "会計上の見積りを見るとき、なぜ「前期と同じ」「業界平均に近い」だけでは安心できないのか説明してください。",
    "answer": "見積りは仮定の上に乗っている。見るべきは、その仮定が今年の状況でも妥当か、主観が入りすぎていないか、過去の実績からどれだけ離れているかである。前期踏襲や業界平均への収束は、楽な数字を選んでいる兆候にもなる。",
    "checkpoints": [
      "見るべきは仮定の妥当性と主観の入り方である",
      "前期と同じ・業界平均では安心できない理由に触れている"
    ]
  },
  {
    "id": 55,
    "category": "evidence",
    "theme": "カイティング(kiting)の見つけ方",
    "kind": "why",
    "q": "期末の口座間振替表を見て、カイティング(kiting)を疑うのはどんな日付のずれか説明してください。",
    "answer": "カイティング(kiting)は、同じ資金を期末に二つの口座の残高として見せる操作である。受け取り側では期末前に帳簿または銀行に入金されているのに、払い出し側では翌期に帳簿計上されている、というずれが典型である。入金の記録日／銀行日と、出金の記録日／銀行日を四つ並べて、期末をまたいで入金だけ先に乗っていないかを見る。",
    "checkpoints": [
      "入金が期末前、出金が翌期、というずれを疑う",
      "同じ資金を二つの残高に見せる操作である"
    ]
  },
  {
    "id": 56,
    "category": "evidence",
    "theme": "肯定確認(positive confirmation)の未回答",
    "kind": "definition",
    "q": "売掛金(accounts receivable)の肯定確認(positive confirmation)が返ってこないとき、最初に何をし、それでもダメなら何をするか説明してください。",
    "answer": "肯定確認(positive confirmation)は、相手が「その残高でよい」と返事して初めて証拠になる。未回答は、実在性(existence)の証拠がまだない状態である。確認状の送付と再送は、監査人がコントロールを維持したまま行う。必要なら依頼人に、相手が監査人へ返信するよう促させる。それでも取れなければ、期末後の入金や出荷書類など、代替の実証手続(substantive procedures)に切り替える。未回答を問題なしとみなすことはできない。",
    "checkpoints": [
      "未回答は証拠がまだなく、再送は監査人がコントロールする",
      "それでもダメなら代替手続（入金・出荷など）"
    ]
  },
  {
    "id": 57,
    "category": "evidence",
    "theme": "未記録の除却(unrecorded disposal)",
    "kind": "why",
    "q": "固定資産が除却されたのに帳簿に残っている疑いを、どちら向きにテストするか説明してください。除却漏れは網羅性(completeness)ではありません。",
    "answer": "除却漏れは「載っているものが無い」なので実在性(existence)の欠けであり、網羅性(completeness)ではない。網羅性は「本物が帳簿から漏れていないか」である。だから台帳から工場や現物へ辿り、その番号の資産はまだあるかを見る。現場から台帳へ辿るのは、未記録の取得(unrecorded acquisition)、つまり網羅性のテストである。",
    "checkpoints": [
      "未記録除却(unrecorded disposal)は実在性(existence)であり、網羅性(completeness)ではない",
      "帳簿→現物。現物→帳簿は未記録取得（網羅）"
    ]
  },
  {
    "id": 58,
    "category": "evidence",
    "theme": "買掛の実在と網羅",
    "kind": "meaning",
    "q": "買掛金(accounts payable)で「載っているものが本物か」と「本物が漏れていないか」は、手続がどう分かれるか説明してください。方向を間違えると、何をテストしたことになるかも言ってください。",
    "answer": "載っている買掛の実在(existence)・評価(valuation)は、補助元帳から発注書・入庫報告へ辿る。漏れている買掛の網羅は、期末後の支払、未開封の請求書、入庫済み未計上など、帳簿の外から帳簿へ入る。未開封郵便の閲覧は網羅向きであって、すでに計上された残高の実在テストにはならない。方向を逆にすると、別のアサーション(assertion)をテストしたことになる。",
    "checkpoints": [
      "実在は帳簿→発注・入庫、網羅は帳簿の外→帳簿",
      "未開封郵便などが網羅向きで、方向を間違えると別アサーション(assertion)になる"
    ]
  },
  {
    "id": 59,
    "category": "control",
    "theme": "統合監査(integrated audit)",
    "kind": "definition",
    "q": "公開会社(public company)のICFR監査と財務諸表監査(financial statement audit)は、どちらを先に終わらせる決まりがあるか説明してください。",
    "answer": "決まりはない。PCAOBのもとでは、内部統制(internal control)監査と財務諸表監査(financial statement audit)は統合して実施する。同じリスク評価と証拠の一部を、二つの意見に使う。分けるのは報告書の書き方（結合か分離か）であって、現場の作業を順番待ちすることではない。",
    "checkpoints": [
      "二つは統合して実施し、どちらを先に完了させる順序はない",
      "報告書の結合・分離と、作業の統合は別"
    ]
  },
  {
    "id": 60,
    "category": "evidence",
    "theme": "後発事象(subsequent events)の手続",
    "kind": "definition",
    "q": "期末後に起きたことが、期末の財務諸表(financial statements)に効いていないかを見るとき、監査人は何をするか説明してください。",
    "answer": "後発事象(subsequent events)の手続は、期末日から報告書日までの出来事を拾う作業である。期末後の議事録(minutes)、経営者や顧問弁護士への質問、経営者確認書(written representations)、期末後の銀行取引の閲覧が典型である。後発をたまたま見つけたら直すのではなく、探す手続を計画に入れる。",
    "checkpoints": [
      "対象期間が期末日から報告書日までである",
      "手続例を2つ以上挙げ、探す手続として計画することに触れている"
    ]
  },
  {
    "id": 61,
    "category": "evidence",
    "theme": "弁護士確認状(inquiry of the client's lawyer)",
    "kind": "why",
    "q": "訴訟や請求について弁護士に確認状を出す主目的は何か。何が主目的ではないかも説明してください。",
    "answer": "主目的は、経営者が示した訴訟・請求の一覧を、弁護士側の情報で裏付けることである。弁護士に結果を予測してほしい、過去の法律意見の歴史を全部出してほしい、ことが主目的ではない。弁護士が答えを制限してきた場合は、範囲の制約(scope limitation)になり得る。",
    "checkpoints": [
      "主目的が経営者情報の裏付けである",
      "結果予測や歴史的意見の取得が主目的ではない"
    ]
  },
  {
    "id": 62,
    "category": "reporting",
    "theme": "関連当事者(related parties)取引",
    "kind": "meaning",
    "q": "関連当事者(related parties)との取引を監査するとき、いちばん見るべきなのは「値段が公正か」か「開示(disclosure)が足りるか」か。理由とともに説明してください。",
    "answer": "いちばん見るのは開示(disclosure)の十分性(sufficiency)と適切性(appropriateness)である。関連当事者(related parties)取引は、独立第三者と同じ条件で行われているとは限らない。利用者が判断できるよう、誰と、どんな関係で、何が起きたかが注記に出ているかを見る。",
    "checkpoints": [
      "最優先が開示(disclosure)の十分性(sufficiency)・適切性(appropriateness)である",
      "独立第三者と同じ条件とは限らない、という理由"
    ]
  },
  {
    "id": 63,
    "category": "evidence",
    "theme": "売掛回転と貸倒引当(allowance for doubtful accounts)",
    "kind": "why",
    "q": "売掛金(accounts receivable)の回収が遅くなっているのに、貸倒引当(allowance for doubtful accounts)の比率が下がっている。監査人は何を疑うか説明してください。",
    "answer": "回収の遅れは、回収不能が増えている兆候である。なのに引当比率が下がるのは、評価のアサーション(assertion)、つまり引当の過小計上を疑う材料になる。物語が食い違ったら、年齢調べ(aging)や個別引当の実証を厚くする。",
    "checkpoints": [
      "引当の過小計上（評価）を疑う",
      "回収遅延と引当低下の食い違いを読み、実証を厚くする"
    ]
  },
  {
    "id": 64,
    "category": "control",
    "theme": "ITの自動統制",
    "kind": "definition",
    "q": "「与信保留の得意先には出荷できない」ようにシステムが止めている統制を、どう確かめるか説明してください。",
    "answer": "自動統制は、システムが本当に止めるかを直接試す。与信保留の得意先で出荷や受注を入力し、処理が拒否されること、承認なしに上書きできないことを確認する。設定画面や担当者の説明だけでは、運用の有効性(operating effectiveness)の証拠として弱い。",
    "checkpoints": [
      "禁止対象で処理を試み、システムが止めるかを見る",
      "承認なしのオーバーライドができないことも見る"
    ]
  },
  {
    "id": 65,
    "category": "ethics",
    "theme": "元クライアント勤務者",
    "kind": "why",
    "q": "依頼人の元役員が監査法人に入ったとき、どの期間の証明業務(attest engagement)に入れないのか説明してください。",
    "answer": "その人が依頼人に在籍していた期間を含む財務諸表(financial statements)の証明業務(attest engagement)には入れない。自分が出した数字や決裁を、あとから自分で監査することになるからである。在籍期間を含まない後の期間で、依頼人との関係が切れているなら参加できる。",
    "checkpoints": [
      "在籍期間を含む財務諸表(financial statements)の証明業務(attest engagement)には入れない",
      "自分の作った数字を自分で見ることになる、という理由"
    ]
  },
  {
    "id": 66,
    "category": "evidence",
    "theme": "不正(fraud)リスクへの全般的対応",
    "kind": "definition",
    "q": "評価した不正(fraud)リスクへの「全般的な対応(overall responses)」とは、個別手続の追加と何が違うか説明してください。",
    "answer": "全般的な対応(overall responses)は、チームの組み方、監督の厚さ、予測不能な手続、会計方針(accounting policies)や見積りへの目の置き方など、案件全体の姿勢を変えることである。個別の実証を一本足す話ではない。全般的対応をせずに、いつものプログラムへ不正(fraud)リスクを足し算するだけでは足りない。",
    "checkpoints": [
      "全般的対応がチーム・監督・予測不能さなど案件全体の姿勢である",
      "個別手続の一本追加とは違う"
    ]
  },
  {
    "id": 67,
    "category": "concept",
    "theme": "契約条件の合意",
    "kind": "definition",
    "q": "監査契約で、依頼人と監査人が最初に合意しておくべきなのは何か。なぜ後回しにできないのか説明してください。",
    "answer": "目的と範囲、経営者の責任(management's responsibilities)、監査人の責任(auditor's responsibilities)、適用される報告の枠組みを、引受け(acceptance)時に合意する。非発行会社(nonissuer)ではエンゲージメントレターが典型である。ここが曖昧なまま現場に入ると、経営者が「全部保証してくれる」と誤解したり、必要な資料を出さなかったりする。",
    "checkpoints": [
      "目的・双方の責任・枠組みを引受け(acceptance)時に合意する",
      "後回しにすると責任の誤解が起きる"
    ]
  },
  {
    "id": 68,
    "category": "evidence",
    "theme": "否定確認(negative confirmation)を使えるとき",
    "kind": "why",
    "q": "売掛金(accounts receivable)の確認で、否定確認(negative confirmation)を当該アサーション(assertion)の主な実証にしてよい条件は何か。肯定確認(positive confirmation)との違いで説明してください。",
    "answer": "否定確認(negative confirmation)は、相手が「違う」ときだけ返事する。未回答を同意とみなすので、証拠としては弱い。主な実証にするなら、次がすべて必要である。(1)重要な虚偽表示(material misstatement)リスク(risk of material misstatement)が低く、関連統制の運用有効性の証拠がある、(2)多数の小口で同質の残高である、(3)例外が極めて少ない見込みである、(4)受領者が依頼を無視する事情を監査人が知らない。相手が返事してくれそう、は条件ではない。一つでも欠ければ肯定確認(positive confirmation)にする。",
    "checkpoints": [
      "否定確認(negative confirmation)は未回答を同意とみなすので弱い",
      "4条件をすべて満たすときだけ主な実証にでき、「応じる見込み」は条件ではない"
    ]
  },
  {
    "id": 69,
    "category": "control",
    "theme": "内部監査人(internal auditor)の利用",
    "kind": "meaning",
    "q": "外部監査人(external auditor)は、内部監査人(internal auditor)の作業をどこまで使ってよいか。使ってはいけない線はどこか説明してください。",
    "answer": "内部監査人(internal auditor)の作業は、その人の能力(competence)と客観性(objectivity)を評価したうえで使える。リスクが高いほど依拠(reliance)は減らし、再実施(reperformance)を厚くする。低リスクの領域にしか使えない、ではない。意見を出す判断、リスクの評価、十分性(sufficiency)の最終判断は外部監査人(external auditor)のものである。重要な判断の丸投げや、客観性を失っている内部監査人への依拠はいけない。",
    "checkpoints": [
      "使える前提が能力(competence)と客観性(objectivity)の評価で、リスクが高いほど依拠(reliance)を減らす",
      "意見や重要な判断は外部監査人(external auditor)に残る"
    ]
  },
  {
    "id": 70,
    "category": "control",
    "theme": "小規模企業の統制",
    "kind": "meaning",
    "q": "小規模企業の内部統制(internal control)は「形式が弱いからリスク評価も弱い」と言えるか。COSOの見方で説明してください。",
    "answer": "言えない。形は規模に合わせてよい。書類がないことと、統制がないことは別である。ただし経営者への権限集中は、無効化(management override)のリスクを上げる。",
    "checkpoints": [
      "形は規模に合わせてよく、書類がないことと統制がないことは別",
      "権限集中は無効化(management override)リスクを上げる"
    ]
  }
];
