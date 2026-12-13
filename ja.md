# iPS細胞の編集からオルガノイドの観測まで

[日本語](ja.md) · [English](en.md)


<h2>編集（Edit）</h2>

<h3>1-1. CRISPR-Cas9で何ができるか</h3>

<p><b>〔事実〕</b> CRISPR-Cas9は、ゲノムの狙った位置を切断する道具である。切った後の直り方によって、</p>

<p>• <strong>ノックアウト（KO）</strong>：遺伝子を機能しない状態にする</p>

<p>• <strong>ノックイン（KI）</strong>：狙った配列（患者と同じ1塩基置換、蛍光タンパク質の遺伝子など）を入れる</p>

<p>の2つができる。受託企業 EditCo Bio は iPS細胞のノックアウトで編集効率95%超と自社ページに記載している（確認日2026-12-11。<strong>自社公開値であり第三者検証ではない</strong>）。</p>

<p><strong><b>〔構想〕</b> 遺伝性疾患については、これで再現できれば十分である。</strong> 原因となる遺伝子変異が分かっている疾患なら、健常なiPS細胞にその変異を入れる（あるいは遺伝子を壊す）ことで、その疾患の細胞を作れる。患者から細胞を集めなくてよく、変異以外の遺伝的背景が揃った対照（アイソジェニック対照）を同時に作れるため、観察された差を変異のせいだと言い切れる。</p>

<h3>1-2. 構想の中心：編集は毎回やらない。キャッシュとして持つ</h3>

<p><strong><b>〔構想〕</b> ここが本構想の中心的な主張である。</strong></p>

<p>典型的な遺伝性疾患は、原因遺伝子が既に分かっており、注文が繰り返される。これらに対して毎回ゼロから編集するのは、ソフトウェアで言えば同じ計算を毎回やり直すようなものである。<strong>あらかじめ編集済みのiPS細胞株をバンクとして持ち、さらに一定の段階までオルガノイド化を進めて凍結保存しておけば、注文に対して解凍して出荷できる。</strong> これが「キャッシュ」にあたる。</p>

<p>一方で、典型的な遺伝病から外れるもの ― 複数の遺伝子変異の組み合わせ、特定の患者固有の変異、顧客が指定する任意の遺伝型 ― は、注文の種類が事実上無限にあるので在庫化できない。<strong>これらは受託生産としてその場で作る。</strong></p>

<table><thead><tr><th>二階建ての構造</th><th>対象</th><th>提供の形</th><th>納期を決めるもの</th></tr>
</thead><tbody><tr><td><strong>第1層：在庫（キャッシュ）</strong></td><td>原因遺伝子が確定した単一遺伝子疾患。繰り返し注文が来るもの</td><td>編集済みiPS株＋一定段階まで進めたオルガノイドを凍結在庫</td><td>解凍と最終分化のみ</td></tr>
<tr><td><strong>第2層：受託生産（オンデマンド）</strong></td><td>複数変異の組み合わせ、顧客指定の任意の遺伝型、患者固有変異</td><td>注文を受けてから編集・分化</td><td>編集＋クローン化＋分化の全工程</td></tr>
</tbody></table>

<p><b>〔事実〕</b> この二階建てが成立する根拠として確認できていること：</p>

<p>• <strong>在庫にできる根拠</strong>：成体幹細胞由来のオルガノイドは年単位で継代でき、凍結・解凍の基準も一部で数値化されている。韓国MFDSと成均館大学の Organoid Standards Initiative（2023年発足）は腸オルガノイドについて<strong>解凍後生存率50%以上、腸管上皮30%以上、核型46本、STR 10座、フォルスコリン膨潤10〜12時間</strong>という出荷基準を刊行している（Son et al., Front Cell Dev Biol 2024;12:1383893）。</p>

<p>• <strong>在庫化の障害</strong>：<b>〔事実〕</b> <strong>オルガノイドの凍結保存工程は自動化されていない</strong>（SLAS Discovery 2021年レビュー）。また iPS細胞由来オルガノイドは分化に時間がかかり、技術的な繰り返し1回に<strong>1〜9か月</strong>を要するという報告がある（Stem Cell Reports 2023）。</p>

<p>• <b>〔提案〕</b> したがって在庫化の実務的な意味は「完成品を積む」ことではなく、<strong>「分化の途中段階（前駆細胞など）まで進めて凍結し、納期を分化の残り期間まで短縮する」</strong>ことになる可能性が高い。どの段階で凍結するかは臓器ごとに決める設計変数である。</p>

<h3>1-3. 編集工程はどこまで自動化できるか</h3>

<p><b>〔事実〕</b> 工程ごとに成熟度がまったく違う。<strong>前半（設計から遺伝型確認まで）は装置も受託も実在して動いており、後半（分化以降）が律速である。</strong> 以下の成熟度区分はClaudeの整理で、業界標準ではない。</p>

<p>L5＝定常運用 · L4＝実証 · L3＝部分自動化 · L2＝研究段階 · L1＝ほぼ手作業</p>

<table><thead><tr><th>工程</th><th>英語</th><th>成熟度</th><th>実在する装置・実績（<b>〔事実〕</b> ）</th><th>自動化できていない部分</th></tr>
</thead><tbody><tr><td>ガイドRNA設計</td><td>gRNA design</td><td><strong>L5</strong></td><td>ソフトウェアで完結。活性予測・修復結果予測ツールが複数</td><td>予測精度は細胞種依存。結果は配列を読まないと分からない</td></tr>
<tr><td>細胞への導入</td><td>Delivery</td><td><strong>L4〜L5</strong></td><td>標準手順が公開。プレート単位の一括導入は装置化済み</td><td>効率の第三者検証値がない</td></tr>
<tr><td><strong>クローン単離</strong></td><td>Clone isolation</td><td><strong>L4</strong></td><td><strong>ヤマハ発動機 CELL HANDLER</strong>。<strong>クローニング効率約60.1%</strong>（36プレート2,255穴から1,372クローン）、<strong>96.3%が単一細胞由来と確認</strong>、1,000超を遺伝型解析（Takahashi et al., Stem Cell Res Ther 16:295, 2025）。後継機 CELL HANDLER 2 は2025年3月発売</td><td>株の拡大培養（2〜4週間）や保存、解析準備などに手作業が残る</td></tr>
<tr><td>遺伝型確認</td><td>Genotyping</td><td><strong>L4〜L5</strong></td><td>シーケンスや定量的遺伝子解析</td><td><strong>標準QCで見逃す異常がある</strong>（下記）</td></tr>
<tr><td>拡大培養・維持</td><td>Expansion</td><td><strong>L4〜L5</strong></td><td>米国NIH NCATS：<strong>90株を並行、280枚のアッセイプレートを同時培養、525万細胞から12日で90.7億細胞</strong>（Stem Cell Reports 16:3076, 2021）。AbbVie：<strong>20株を18日間並行</strong>、患者72株を6か月未満で拡大、50継代以上で核型安定（Stem Cells Transl Med 2026）</td><td><b>〔提案〕</b> いずれも未編集の健常株での実績。編集後クローンは増殖速度が株ごとに違い、同じスケジュールで回せる保証はない</td></tr>
<tr><td>オルガノイド化（3D形成・足場操作）</td><td>3D formation</td><td><strong>L3</strong></td><td>Hamilton Microlab VANTAGE ＋ 撮像装置で384穴の全工程を自動化（Bozal et al., SLAS Discovery 2024）。中国・復旦大学は一貫自動化装置で<strong>2,802化合物を129枚の96穴プレートで一次スクリーニングし、全プレートで Z′ &gt; 0.7</strong>（Xu et al., Life Medicine 2025）</td><td><b>〔事実〕</b> <strong>成功例のほとんどは患者由来のがんオルガノイド</strong>で、分化工程を通らない。iPS由来で同じ数値が出る根拠にはならない</td></tr>
</tbody></table>

<p><b>〔事実〕</b> <strong>標準的な品質確認では見逃す異常がある。これが編集工程の本質的な難所である。</strong></p>

<p>• 編集後のヒト多能性幹細胞13株を精密に調べたところ、<strong>ガイド配列と相同性のない部位に91.2 kb と 136 kb の大きな欠失が13株中2株（約15%）で見つかった</strong>。既存のオフターゲット予測ツールはどちらも予測していなかった。核型分析は約5 Mb以下の再編成を見逃す（Nature Communications 2023）。</p>

<p>• 「ホモ接合だと思っていたものが、実は片方のアレルが丸ごと失われたヘミ接合かもしれない」という報告がある。標的部位のPCRと配列確認だけでは区別できない（2022年）。</p>

<p><b>〔事実〕</b> さらに、注文の内容によって歩留まりが変わる。<strong>ヘテロ接合（片方のアレルだけ変異）は、乱数モデルの予測より有意に取れにくい</strong>（3遺伝子すべてで。Takahashi et al. 2025。ただしiPS株1種・3遺伝子のみの結果）。疾患モデルでは片アレル変異が重要な場合が多いため、これは商品仕様に直接響く。</p>

<p><b>〔提案〕</b> また、同じ編集をした株でも分化の仕方が違うため（クローン間ばらつき）、文献の標準的な対処は「独立したクローンを複数使う」である。<strong>原価計算の単位は「1遺伝子＝1株」ではなく「1遺伝子＝独立クローン2〜3株＋親株対照」とすべきである。</strong> これは自動化の価値を上げる要因でもある。</p>

<h3>1-4. 単一遺伝子の編集では対処できない領域と、その対処法</h3>

<p><b>〔提案〕</b> 疾患を「病気の正体」で分類すると、CRISPRによる編集が届く範囲と届かない範囲がはっきりする。<strong>この表が、本資料で最も重要な1枚である。</strong> 届かないことを隠すより、届く範囲を明示するほうが信頼される。</p>

<table><thead><tr><th>疾患の型</th><th>例</th><th>編集だけで届くか</th><th>届かない理由（<b>〔事実〕</b> ）</th><th>対処法</th></tr>
</thead><tbody><tr><td><strong>1. 単一遺伝子・細胞自律型</strong><br>Monogenic, cell-autonomous</td><td>嚢胞性線維症、各種酵素欠損症、多発性嚢胞腎</td><td><strong>届く。ここが最も強い</strong></td><td>—</td><td>CRISPRまたは患者iPS細胞。アイソジェニック対照を置く</td></tr>
<tr><td><strong>2. エピゲノム型</strong><br>Epigenetic</td><td>アンジェルマン症候群、プラダー・ウィリ症候群、脆弱X症候群</td><td><strong>届かない</strong></td><td><strong>iPS細胞を作る工程でエピゲノムがリセット・攪乱される。</strong> 対照5系統中1系統でPWS-IC領域の母由来メチル化が失われ、MKRN3領域は全系統で異常高メチル化（Pólvora-Brandão, Hum Mol Genet 27:3999, 2018）。逆に脆弱XのFMR1メチル化は初期化を逃れて残る（Urbach, Cell Stem Cell 6:407, 2010）。<strong>座位ごとに挙動が違い、事前に予測できない</strong></td><td>患者組織由来モデル。エピゲノム編集は標準化されていない。</td></tr>
<tr><td><strong>3. 炎症・線維化（細胞間相互作用）型</strong><br>Inflammation &amp; fibrosis</td><td>炎症性腸疾患、脂肪肝炎（MASH）、肝線維化、肺線維症</td><td><strong>届かない（単独では）</strong></td><td><strong>免疫細胞は中胚葉・血液系譜なので、上皮オルガノイドには原理的に入っていない。</strong> 間質細胞も同様</td><td>免疫・間質を含む複数の細胞種の相互作用が論点。</td></tr>
<tr><td><strong>4. 時間・加齢型</strong><br>Time &amp; ageing</td><td>孤発性アルツハイマー病、孤発性パーキンソン病、肝硬変</td><td><strong>届かない</strong></td><td><strong>確立した手口が存在しない。</strong> 無限に増やせることと、年齢の痕跡を保つことが両立しない（初期化すると若返る）</td><td>加齢の代用指標には限界がある。家族性と孤発性は区別する。</td></tr>
<tr><td><strong>5. 多因子型</strong><br>Polygenic</td><td>2型糖尿病、精神疾患</td><td>部分的に届く</td><td>寄与する遺伝子が多数あり、1つ壊しても表現型が出ない</td><td>モザイクモデルで寄与遺伝子を順位づけする研究。</td></tr>
<tr><td><strong>6. 臓器間・全身型</strong><br>Inter-organ / systemic</td><td>門脈圧亢進症、心腎連関</td><td><strong>届かない</strong></td><td><strong>オルガノイドの定義の外。</strong> 複数臓器と循環が必要</td><td><b>〔提案〕</b> <strong>対象から外すのが妥当。</strong> 「いつかできる」と書くと構想全体の信頼性を落とす</td></tr>
</tbody></table>

<h3>1-5. 総括：編集＋オルガノイドで今できること、できないこと</h3>

<table><thead><tr><th>できること（<b>〔事実〕</b> に基づく）</th><th>できないこと（<b>〔事実〕</b> として限界が報告されている）</th></tr>
</thead><tbody><tr><td>原因遺伝子が分かっている疾患の細胞を、患者を待たずに作る</td><td>エピゲノム疾患の再現（iPS化でリセットされる）</td></tr>
<tr><td>変異以外が同一の対照（アイソジェニック）を同時に用意する</td><td>加齢そのものの再現</td></tr>
<tr><td>同じ遺伝型のオルガノイドを繰り返し大量に作る</td><td>免疫が関わる反応（特異体質性の薬剤性肝障害など）を単独で見ること</td></tr>
<tr><td>蛍光レポーターを株に組み込み、測定を安くする</td><td>生体並みの成熟（iPS由来は胎児段階にとどまりやすい）</td></tr>
<tr><td>クローン単離を装置で自動化する（効率約60%）</td><td>灌流を持つ血管化（総説が「まだ存在しない」と明記）</td></tr>
<tr><td>高い編集効率の報告</td><td>ヘテロ接合の安定した取得、必須遺伝子のノックアウト</td></tr>
<tr><td>1,000株規模の遺伝型解析</td><td>出荷規格の設定（業界標準が存在しない）</td></tr>
</tbody></table>

<p><b>〔提案〕</b> <strong>限界のうち最も商売に響くのは「出荷規格が存在しない」ことである。</strong> 規格がなければ自動化もできない。逆に言えば、自分で規格を作って先に標準化すれば優位になりうる。</p>

<h3>1-6. 創薬の文脈で、編集を「どういじると何が実現できるか」</h3>

<p><b>〔提案〕</b> 編集は疾患モデルを作るためだけのものではない。創薬で意味を持つ使い方を体系的に並べると、次の6つになる。</p>

<table><thead><tr><th>#</th><th>編集の使い方（EN）</th><th>具体的に何をいじるか</th><th>何が実現できるか</th><th>確認できている実例</th></tr>
</thead><tbody><tr><td>1</td><td><strong>Build the disease</strong>（疾患表現型を作る）</td><td>原因遺伝子をKO／患者変異をKI</td><td>表現型を正常に戻す化合物を探せる（表現型回復型スクリーニング）</td><td><b>〔事実〕</b> 嚢胞性線維症の腸オルガノイドで、膨潤反応を指標に薬を選び、<strong>極めて稀な変異の患者2人に実際に処方して明確な臨床反応</strong>（Clevers研、J Vis Exp 2017）</td></tr>
<tr><td>2</td><td><strong>Build the readout</strong>（測定装置を細胞に埋め込む）</td><td>蛍光・発光レポーターをKI（遺伝子発現、カルシウム、カスパーゼ活性、輸送基質など）</td><td>測定が安く・速く・非破壊になる。<strong><b>〔提案〕</b> 本構想が最も活かせる使い方</strong></td><td><b>〔事実〕</b> レポーターによる薬剤評価の報告（Han et al., Nature 2021）。蛍光標識胆汁酸の輸送を加えた肝毒性判定で<strong>感度88.7%・特異度88.9%</strong>（Shinozawa et al., Gastroenterology 2020）。</td></tr>
<tr><td>3</td><td><strong>Validate the target</strong>（標的を検証する）</td><td>標的遺伝子をKOした株と、薬で阻害した系を突き合わせる</td><td>薬が狙った標的で効いているか（オンターゲットか）を判定できる</td><td><b>〔提案〕</b> 構造は正しいが、<strong>オルガノイドで大規模にやった公開例は確認できていない。</strong> 空白か需要がないかは未判定</td></tr>
<tr><td>4</td><td><strong>Build the background</strong>（遺伝的背景を作る）</td><td>薬物代謝酵素・トランスポーター・HLA型などの多型を入れた株を揃える</td><td><strong>遺伝的背景ごとに毒性の出やすさが違うことを体外で示せる</strong></td><td><b>〔提案〕</b> 公開された大規模例は未確認。ただし毒性試験は規制上必ず実施され予算が確実にある領域</td></tr>
<tr><td>5</td><td><strong>Build the receptor</strong>（取り込み口を作る）</td><td>受容体・輸送体と取り込みの関係</td><td>核酸医薬・遺伝子治療の「届くかどうか」を順位づけできる</td><td><b>〔事実〕</b> GalNAc型siRNAの取り込みは<strong>ASGR1受容体依存</strong>で、初代ヒト肝細胞スフェロイドではマウスと一致する結果が出る（Scholten et al., Clin Transl Sci 2026）。一方 <strong>HepG2細胞では化学修飾の効力差が出ず順位づけできない</strong>。<strong>iPS由来肝オルガノイドでASGR1を十分発現させて順位づけしたデータは未公開＝空白</strong></td></tr>
<tr><td>6</td><td><strong>Make it switchable</strong>（条件付きにする）</td><td>条件付きKO</td><td>生存に必須な遺伝子も扱える。時間を指定して壊せる</td><td><b>〔事実〕</b> 多能性に必須な遺伝子は同定済みで、通常のKOでは株が取れない。条件付きKOは別サービスとして売られていた</td></tr>
</tbody></table>

<h2>分化（Differentiate）</h2>

<h3>2-1. 工程の構造と、「疾患ごとに分化法が変わるわけではない」という論点</h3>

<p><b>〔提案〕</b> 発生の順に並べると、共通化できる部分と臓器固有の部分の境目がはっきりする。</p>

<table><thead><tr><th>段</th><th>内容（EN）</th><th>共通化の可否</th></tr>
</thead><tbody><tr><td>0</td><td>iPSC maintenance &amp; expansion（未分化のまま増やす）</td><td><strong>完全に共通。</strong> 90株並行の実績あり</td></tr>
<tr><td>1</td><td>Germ-layer induction（内胚葉・中胚葉・神経外胚葉への誘導）</td><td><strong>ほぼ共通。レシピは3〜4本</strong></td></tr>
<tr><td>2</td><td>Axial patterning（前後・背腹の位置情報＝どの臓器になるか）</td><td><strong>少数のモルフォゲンの組み合わせ。</strong> ここが分岐点の本体</td></tr>
<tr><td>3</td><td>Organ-specific differentiation（臓器固有の分化・成熟）</td><td><strong>臓器ごとに1本ずつ必要。ここが律速</strong></td></tr>
<tr><td>4</td><td>3D formation / ECM（立体化・足場操作）</td><td>共通だが材料が単一障害点</td></tr>
<tr><td>5</td><td>Quality control（品質確認）</td><td><strong>規格が存在しない。全臓器共通の空白</strong></td></tr>
</tbody></table>

<p><strong><b>〔構想〕</b> 編集した遺伝子の種類によって分化の難易度が大きく変わるわけではない。</strong> 増殖や幹細胞性に関わる遺伝子をいじれば分化は難しくなりうるが、それ以外の疾患遺伝子であれば、疾患が何であろうと分化の手法そのものに大きな差は出ない。分化の難易度を決めているのは<strong>疾患ではなく臓器</strong>である。</p>

<p><b>〔事実〕</b> この見立てを支持する材料：既存調査では、<strong>培養工程は臓器固有であって疾患固有ではなく、疾患ごとに違うのは「細胞源の入手経路」「病気を入れる工程」「読み出し」の3か所だけ</strong>であると整理されている（疾患オルガノイドの作り方に関する調査、2026-12-11）。したがって1つの臓器のプロトコルを確立すれば複数の疾患に展開できる。</p>

<p><b>〔事実〕</b> 一方、この見立てに注意が要る点も報告されている：</p>

<p>• <strong>多能性の維持や分化に必須な遺伝子</strong>を壊すと、株は取れてもオルガノイドにならない。しかもそれは、クローン単離と拡大培養のコストを払った後に判明する。</p>

<p>• <strong>同じ編集をしたクローンでも分化の仕方が違う</strong>（クローン間ばらつき）。iPS細胞のクローンは1回の初期化で得たものでも、すべてが同じように分化するわけではない（Stem Cell Reports 2023）。肝分化のドナー依存性は2012年にPNASで報告されている。</p>

<p><b>〔提案〕</b> したがって正確には、<strong>「疾患によって分化法は変わらないが、遺伝子によっては分化しなくなる」</strong>である。商品設計上は、引き受ける注文の範囲（必須遺伝子は条件付きKOのみ受ける、など）を最初に決めておく必要がある。</p>

<h3>2-2. 臓器ごとの期間と難易度</h3>

<p><b>〔事実〕</b> 期間は市販キット・公開プロトコルの値（STEMCELL Technologies カタログ、確認日2026-12-11）および各論文から。難易度評価は<b>〔提案〕</b> 。</p>

<table><thead><tr><th>臓器（EN）</th><th>iPS由来の分化期間</th><th>自動化の報告（<b>〔事実〕</b> ）</th><th>難易度</th><th>備考</th></tr>
</thead><tbody><tr><td><strong>中脳</strong> Midbrain</td><td>42〜49日（90〜97日で提供も）</td><td><strong>AMO：作製・維持・固定・染色・透明化まで全自動。マトリゲル不使用でバッチ差を低減</strong></td><td>低〜中</td><td>自動化の先行例が最も厚い</td></tr>
<tr><td><strong>前脳・皮質</strong> Forebrain/cortex</td><td>40〜43日</td><td><strong>ORCA：4万個以上を同時培養、手作業なし</strong></td><td>中</td><td>著者自身が「中脳より著しく不均一」と明記</td></tr>
<tr><td><strong>腎臓</strong> Kidney</td><td>約21日</td><td><strong>21日間のプロトコル全体を分注ロボットで自動実行</strong>（Czerniecki et al., Cell Stem Cell 2018）</td><td>低〜中</td><td><strong>16種類以上の細胞を含み、比率が分化のたびに変わる</strong></td></tr>
<tr><td><strong>腸</strong> Intestine</td><td>30日以内</td><td>クローン単離は装置で実証（成体由来）</td><td>中</td><td><strong>成体組織由来なら1週間で樹立できる</strong>ため、iPS由来を使う理由の説明が要る</td></tr>
<tr><td><strong>肝臓</strong> Liver</td><td>肝細胞様細胞21日</td><td>2Dの肝細胞分化は自動化済み。<strong>オルガノイドの自動化報告なし</strong></td><td>中〜高</td><td><strong>増やす条件と機能（CYP活性）を出す条件が両立しない</strong></td></tr>
<tr><td><strong>気道・肺</strong> Airway/lung</td><td>28日以上</td><td>報告なし</td><td>高</td><td>—</td></tr>
<tr><td><strong>膵臓</strong> Pancreas</td><td>専用キットがカタログにない</td><td>AI閉ループでの分化最適化を試みる企業あり</td><td>高</td><td>グルコース応答性インスリン分泌が最難関の一つ</td></tr>
<tr><td><strong>心臓</strong> Heart</td><td>心筋細胞（2D）は自動化済み</td><td><strong>心臓オルガノイドの自動化報告は確認できず</strong></td><td>高</td><td><strong>「心筋細胞」と「心臓オルガノイド」は別物</strong></td></tr>
<tr><td><strong>網膜</strong> Retina</td><td>—</td><td>培地交換のみ半自動</td><td>非常に高</td><td><strong>成熟に200日以上。スケールアップは商業的に成立しない可能性があると2021年レビューが明記</strong></td></tr>
<tr><td>脊髄／血管／脈絡叢</td><td>30〜75日／5日／30日</td><td>報告なし</td><td>中〜高</td><td>血管は「臓器」より「部品」として扱うのが実際的</td></tr>
</tbody></table>

<p><b>〔提案〕</b> 難易度を決めているのは4つ。<strong>①分化期間（網膜200日と腎21日は装置の占有コストで10倍の差になる）②細胞組成のばらつき ③成体由来の競合の強さ ④自動化の先行例の有無。</strong> この4つで見ると、入口として有利なのは<strong>腎と中脳</strong>である。ただし「作りやすい」と「顧客が金を払う」は別の軸である。</p>

<h3>2-3. もっと高品質なものを作るために、他に何ができるか</h3>

<p><b>〔事実〕</b> 品質を上げる手段は、足場・プロトコル探索・部品の組み立て・検証の4方向にある。</p>

<table><thead><tr><th>手段（EN）</th><th>何をするか</th><th>何が良くなるか</th><th>現状の限界</th></tr>
</thead><tbody><tr><td><strong>足場を変える</strong><br>Scaffold</td><td>マトリゲル（マウス腫瘍由来の基底膜）を、無包埋または化学的に定義された合成ハイドロゲルに置き換える</td><td>ロット間差が減る。免疫原の持ち込みリスクが減る</td><td>マトリゲルの物性と組織の粘着性が自動化の課題。</td></tr>
<tr><td><strong>プロトコルを探索で見つける</strong><br>Morphogen screening</td><td>発生シグナルと細胞種の対応を比較する</td><td>論文の写経ではなく、体系的に新しい細胞種へ到達できる</td><td><b>〔事実〕</b> Paşca研（スタンフォード）は<strong>14種類のモルフォゲン修飾因子のアレイ型スクリーン</strong>を神経オルガノイドで実施し、従来作られていなかった細胞種（ヒト・プルキンエ細胞など）を得た（Cell Stem Cell 2024-12-06）。ただし<strong>in vitro では成熟が不十分</strong>で、プルキンエ細胞の樹状突起は新生仔ラットへ移植して初めて発達した</td></tr>
<tr><td><strong>転写因子で短絡する</strong><br>TF programming</td><td>転写因子による細胞運命の指定</td><td><strong>圧倒的に速い。</strong> 血管オルガノイドを従来の約3週間から<strong>5日</strong>に短縮した例がある（Gong et al., Cell Stem Cell 2025）</td><td><b>〔事実〕</b> <strong>得られるのは細胞であって構造を持つオルガノイドとは限らない。</strong> 十年規模で資本を投じた企業のカタログが<strong>11種類</strong>にとどまる。ヒト転写因子の網羅ライブラリ（3,500超のスプライス異性体）は2023年に公開済み（Joung et al., Cell 186:209）</td></tr>
<tr><td><strong>部品を組み立てる</strong><br>Assembloids</td><td>別々に作ったオルガノイドや細胞種を融合・統合する（免疫細胞入り、血管周皮細胞入り、皮質-線条体、骨＋骨髄など）</td><td>掛け算を足し算に変えられる。N種類の部品でN本のプロトコルだけ維持すればよい。<strong>炎症・線維化・免疫が本体の組織はこれ以外に道がない</strong></td><td><b>〔事実〕</b> 報告はほぼ神経系に偏る。<strong>灌流を持つ血管化モデルは総説が「まだ存在しない」と明記</strong>（Onesto, Kim, Paşca, Cell Stem Cell 2024）。ロット間で同じものができる水準の報告は確認できていない</td></tr>
<tr><td><strong>参照アトラスで検証する</strong><br>Reference atlas validation</td><td>作ったオルガノイドの細胞を単一細胞RNA-seqで読み、公開アトラスの本物の細胞種にどれだけ当たっているか（on-target率）を出す</td><td><strong>「たくさん作れます」ではなく、検証可能な数値で品質を名乗れる</strong></td><td><b>〔事実〕</b> <strong>HEOCA</strong>（内胚葉由来オルガノイド細胞アトラス、806,646細胞・9臓器、Nat Genet 2025-05-12）で、腸の on-target 率は<strong>成体幹細胞由来 約98%、胎児由来 約91%、iPS/ES由来は参照の取り方により中央値23〜84%</strong>。<strong>HNOCA</strong>（神経オルガノイド細胞アトラス、約177万細胞・26プロトコル、Nature 2024）は欠けている細胞種を名指し（赤血球、免疫細胞、血管内皮）。<b>〔提案〕</b> <strong>超えるべき線が既に公開されている</strong></td></tr>
<tr><td><strong>出荷規格を定める</strong><br>Release specification</td><td>何を測れば合格かを決める</td><td>自動化が可能になる。買い手の試験成績書要求に応えられる</td><td><b>〔事実〕</b> <strong>業界標準は存在しない。</strong> 例外として韓国OSIが腸で数値基準を刊行済み（前掲）。<b>〔提案〕</b> <strong>自分で規格を作って先に標準化すれば参入障壁になる</strong></td></tr>
</tbody></table>

<h2>摂動（Perturb）</h2>

<h3>3-1. オルガノイドに加えられるものは4種類しかない</h3>

<p><b>〔提案〕</b> 介入は4種類に尽きる。<strong>創薬の文脈で有用なものに絞って示す。</strong></p>

<table><thead><tr><th>介入（EN）</th><th>具体的に加えるもの</th><th>創薬で何に使うか</th><th>実際の規模（<b>〔事実〕</b> ）</th></tr>
</thead><tbody><tr><td><strong>1. 化合物</strong><br>Compounds</td><td>承認薬ライブラリ、標的薬、抗がん剤、併用</td><td>ヒット探索、毒性評価、併用の最適化</td><td>FDA承認薬<strong>1,172剤</strong>（膵がん）／<strong>238剤×4濃度</strong>（肝毒性）／自動装置で<strong>2,802化合物を129枚の96穴プレート、全プレートで Z′ &gt; 0.7</strong>（Life Medicine 2025）／<strong>現実的な1プレートの密度は薬剤6剤×12濃度×4反復</strong>（SLAS Discovery 2024）</td></tr>
<tr><td><strong>2. 遺伝子操作</strong><br>Genetic perturbation</td><td>CRISPRのKO／抑制（CRISPRi）／活性化（CRISPRa）ライブラリ、モザイクプール</td><td>標的の発見、標的の検証、薬剤感受性を決める遺伝子の同定</td><td>ゲノム規模（ヒト腸オルガノイド、Cell Stem Cell 2020）／患者由来胃オルガノイドで大規模（Nat Commun 2025）／<strong>1つのオルガノイドに36遺伝子をモザイクで</strong>（Nature 2023）／前脳アセンブロイド<strong>約1,000個</strong>で1回のスクリーン</td></tr>
<tr><td><strong>3. 病原体・生物学的因子</strong><br>Pathogens &amp; biologicals</td><td>感染モデル、サイトカイン、免疫細胞、CAR-T、二重特異性抗体</td><td>感染症治療薬、免疫療法の評価、炎症モデル</td><td>肺オルガノイドの研究例（Nature 2021）、免疫腫瘍学では腫瘍片を用いる研究例。</td></tr>
<tr><td><strong>4. 物理化学的環境</strong><br>Physico-chemical environment</td><td>酸素分圧、流れ・ずり応力、硬さ、伸展、栄養制限、<strong>間質細胞の比率</strong></td><td>線維化・脂肪肝モデル、ゾーン構造の再現、成熟の促進</td><td><strong>線維化は間質細胞の比率を変えるだけで出る</strong>。灌流できる血管網を持つ組織をロボットで扱う企業が存在（1回の実験で最大1万組織規模と説明）</td></tr>
</tbody></table>

<p><strong>対照の置き方（これが結果の意味を決める）</strong></p>

<table><thead><tr><th>対照（EN）</th><th>いつ使うか</th><th>なぜ必要か</th></tr>
</thead><tbody><tr><td>アイソジェニック非編集クローン</td><td>すべての遺伝子操作</td><td>差がクローン間ばらつきでないことを示すため</td></tr>
<tr><td>同じ患者の正常組織</td><td>患者由来腫瘍オルガノイド</td><td><b>〔事実〕</b> 腫瘍と正常を同じ患者から並べたバイオバンクの例がある（Cell 2015）</td></tr>
<tr><td><strong>臨床最高血中濃度（Cmax）との比</strong></td><td>すべての毒性評価</td><td><b>〔事実〕</b> 実務の作法。体外で害が出た濃度がCmaxの何倍かで判定する。腸毒性では<strong>IC15 / Cmax &lt; 20倍で陽性</strong>とする運用例がある</td></tr>
<tr><td>独立クローン2〜3株</td><td>すべてのノックアウトの主張</td><td>クローン間ばらつきへの標準的対処</td></tr>
<tr><td>同一バッチで作ったオルガノイド</td><td>すべてのスクリーニング</td><td><b>〔事実〕</b> 文献が明示的に要求している</td></tr>
</tbody></table>

<p>［参考・基礎研究向け］発生の過程そのものを調べる、細胞系譜を追う、組織の自己組織化の原理を調べるといった使い方もあるが、創薬の意思決定には直結しないため本資料では扱わない。</p>

<h3>3-2. 化合物をその場で作るのは、どれくらい現実的か</h3>

<p><b>〔事実〕</b> 「オルガノイドで試したい化合物を、その場で合成する」ことを実際に手がけている企業がある。Chemify（英グラスゴー、Lee Cronin創業）は合成手順をコード化してロボットに実行させる方式をとり、以下が公開されている。</p>

<table><thead><tr><th>確認できたこと（<b>〔事実〕</b> ）</th><th>読み方の注意</th></tr>
</thead><tbody><tr><td>ジフェンヒドラミン、ルフィナミド、シルデナフィルの合成をプログラムで実行し、生成物・収率・純度を評価（Science 2019）</td><td>既知薬の多段階合成と取り出しまでの実証。新薬の発見や臨床用製造とは別</td></tr>
<tr><td>100分子の手順データベースを作り、<strong>50件超を7台の装置で実行</strong>して専門家と収率・純度を比較（Science 2022）</td><td>全100件を実験検証したわけではない。任意の反応の成功率ではない</td></tr>
<tr><td>7種のセンサーによる状態監視、発熱反応の10倍スケール化、終点・故障検知、<strong>選定反応で25〜50反復による収率改善</strong>（Nat Commun 2024）</td><td>制御と探索の実証。全案件で費用・速度が優れることは未証明</td></tr>
<tr><td><strong>合成と生物評価を往復させた実例</strong>：候補を合成し、ショウジョウバエで評価、キナーゼ阻害と遺伝学的検証を手がかりに改良。得られた化合物がマウス由来大腸がんオルガノイドの増殖試験でレゴラフェニブより高い力価（Commun Biol 9:874, 2026）</td><td><strong>オルガノイドはマウス由来のがんモデル。</strong> ヒトでの奏効率や生存利益の比較ではない</td></tr>
<tr><td>結核の案件で、第1標的では<strong>250化合物超を合成し5%が力価目標に到達</strong>、第2標的では約100化合物で一系列の力価が数倍改善（企業の事例紹介）</td><td>企業側の事例。5%を合成成功率や臨床成功率と読まない</td></tr>
<tr><td>2025年6月、約2,000㎡・事業費1,200万ポンドの自動合成施設を開設</td><td>公開写真は機密保護のため加工されており、台数は推定しない</td></tr>
</tbody></table>

<p><b>〔提案〕</b> <strong>この材料から言えること。</strong>「その場で作る」は、<strong>既知の化学系列を少しずつ改良する</strong>用途では実在し、動いている。しかし<strong>任意の構造を希望の純度・数量・納期・価格で作れる</strong>ことは示されていない。実際、価格、最低契約額、標準納期は公開されていない。</p>

<p><strong><b>〔提案〕</b> そして、より重要な論点は「作る」ことではなく「出す」ことにある。</strong> 合成の難所は反応そのものより、<strong>生成物を取り出し、分離し、精製し、構造を同定し、必要量を揃える</strong>工程にある。装置ベンダーの説明でも、反応だけでなく後処理・分離・精製が対象だと明記されている。事業評価に必要な数字として、<strong>候補から納品までの到達率、1件あたりに残る人手の時間、洗浄と故障対応、成功1件あたりの総原価</strong>が挙げられているが、いずれも公開されていない。</p>

<h3>3-3. 工程上のハードボトルネック（Hard things）</h3>

<p><b>〔事実〕</b> 論文の著者たち自身が繰り返し挙げている難所を、工程順に並べる。<strong>これらはロボットを増やしても解けない。</strong></p>

<table><thead><tr><th>ボトルネック（EN）</th><th>内容</th><th>なぜ装置では解けないか</th></tr>
</thead><tbody><tr><td><strong>足場の物性</strong> Matrigel physics</td><td>分注中にゲル化する／ロット間差が大きい／マウス腫瘍由来</td><td><strong>材料の問題。</strong> 冷却や手順で緩和はできるが消えない</td></tr>
<tr><td><strong>大きさのばらつき</strong> Size distribution</td><td>オルガノイドは粘着性で、大きさが揃わない。高密度では融合する</td><td><strong>生物の問題。</strong> 分注精度を上げても元が揃わない</td></tr>
<tr><td><strong>プレート位置の効果</strong> Edge effects</td><td>外周の穴で結果がずれる。中央の穴で信号が約10%低いという報告もある</td><td>ランダム化で部分的にしか消えない</td></tr>
<tr><td><strong>撮像時間</strong> Imaging time</td><td>96穴プレート1枚の共焦点撮像に<strong>約6時間</strong></td><td>画質と速度のトレードオフ。装置の台数を増やすしかない</td></tr>
<tr><td><strong>分化期間そのもの</strong> Culture duration</td><td>iPS由来は技術的繰り返し1回に1〜9か月。網膜は200日超</td><td><strong>時間は買えない。</strong> 凍結在庫（前述の「キャッシュ」）で納期だけは短縮できる</td></tr>
<tr><td><strong>化合物の供給</strong> Compound supply</td><td>精製・構造同定・必要量の確保。到達率と人手の時間が公開されていない</td><td>合成の自動化と、必要量を揃えることは別</td></tr>
<tr><td><strong>化合物の挙動</strong> Compound behaviour</td><td>一部の薬剤はプレートのプラスチックに吸着する。疎水性薬剤を素材が吸う</td><td>材料選択の問題</td></tr>
<tr><td><strong>送達の漏れ</strong> Cross-talk</td><td>微小流路デバイスでは、10分を超える連続投与で隣室へ約10%漏れる</td><td>設計の問題。効果の遅い薬に使えない</td></tr>
<tr><td><strong>汚染</strong> Contamination</td><td>真菌汚染で一部の穴を失った、という報告</td><td>長期培養の宿命</td></tr>
<tr><td><strong>出荷規格の不在</strong> No release spec</td><td>何を測れば合格かが決まっていない</td><td><strong>規格がないものは自動化できない</strong></td></tr>
</tbody></table>

<h3>3-4. 見落とされやすい摂動の型</h3>

<p><b>〔提案〕</b> 「何を加えるか」の議論では、次の5つが抜けやすい。いずれも創薬の判断に直結する。</p>

<p>1. <strong>併用と順序（Combination and sequence）</strong> ― 2剤以上を同時に、あるいは順番に加える。実際の治療は併用が普通であり、受託側も「逐次処理で併用療法を近似する」と説明している。組み合わせ数は急速に増えるため、設計が勝負になる。</p>

<p>2. <strong>時間軸（Dosing schedule）</strong> ― 単回か反復か、休薬を挟むか。慢性毒性や薬が効かなくなる現象は、1回の投与では見えない。</p>

<p>3. <strong>耐性の獲得（Resistance evolution）</strong> ― 薬を長期間かけ続けて、生き残った集団がどう変わったかを見る。がん領域で意味が大きい。</p>

<p>4. <strong>代謝物とプロドラッグ（Metabolites and prodrugs）</strong> ― 親化合物ではなく、体内で変換された後の分子が効く／害をなす場合がある。肝臓を介さない培養系では原理的に見えない。</p>

<p>5. <strong>モダリティの違い（Modality）</strong> ― 低分子だけでなく、抗体、核酸医薬、細胞療法、ウイルスベクターでは「届くかどうか」が律速になる。ここでは摂動と観測が一体化する（届いた量そのものを測る）。</p>

<h2>観測（Observe）</h2>

<h3>4-1. 読み出しの12層</h3>

<p><b>〔提案〕</b> 測れるものは12の層に分けられる。<strong>各層について、測ると細胞が死ぬか（破壊的か）、自動化できるか、単価の桁、スクリーニングに耐えるかを示す。</strong></p>

<p><strong>Z′（Z-プライム）値</strong>について：<b>〔事実〕</b> 陽性対照と陰性対照がどれだけきれいに分かれるかを示す指標で、<strong>0.5以上がスクリーニング実用の目安、0.4以下は実用にならない</strong>。本資料で最も重要な数字である。</p>

<table><thead><tr><th>層</th><th>読み出し（EN）</th><th>測るもの</th><th>破壊的</th><th>自動化</th><th>単価の桁<b>〔提案〕</b> </th><th>スクリーニング耐性</th></tr>
</thead><tbody><tr><td>R1</td><td><strong>Viability (ATP)</strong> 生存</td><td>生きている細胞の総量</td><td>あり</td><td>◎</td><td>最安の部類</td><td><b>〔事実〕</b> <strong>Z′ = 0.78</strong></td></tr>
<tr><td>R2</td><td><strong>Morphology / swelling</strong> 形態・膨潤</td><td>個数、面積、体積、嚢胞、膨潤の速さ</td><td><strong>なし</strong></td><td>◎</td><td>最安（試薬不要）</td><td><b>〔事実〕</b> <strong>明視野で Z′ = 0.69〜0.80</strong></td></tr>
<tr><td>R3</td><td><strong>High-content imaging</strong> ハイコンテント画像</td><td>細胞種ごとの数と位置、核の形、DNA損傷</td><td>あり</td><td>△</td><td>中</td><td><b>〔事実〕</b> <strong>不安定：同じ親株のサブクローン間で 0.596 / 0.034 / 0.285</strong></td></tr>
<tr><td>R3b</td><td><strong>Label-free + AI</strong> ラベルフリーAI</td><td>染色なしの画像から生死・反応の型を推定</td><td><strong>なし</strong></td><td>◎</td><td>最安</td><td>検証途上</td></tr>
<tr><td>R3c</td><td><strong>3D Cell Painting</strong> 形態プロファイリング</td><td>1細胞あたり数百〜数千の形態特徴＝薬の「指紋」</td><td>あり</td><td>○</td><td>中〜高</td><td>検証途上</td></tr>
<tr><td>R4</td><td><strong>Reporters</strong> レポーター</td><td>特定のイベント（侵入、発現、輸送、生死）を光に変える</td><td>設計次第</td><td>◎</td><td>低〜中</td><td><b>〔事実〕</b> ライブラリ規模で実運用</td></tr>
<tr><td>R5</td><td><strong>Secreted factors</strong> 分泌物・代謝</td><td>培地中のアルブミン、サイトカイン、薬物濃度、傷害マーカー</td><td><strong>なし</strong></td><td>○</td><td>中</td><td>商用で実運用</td></tr>
<tr><td>R6</td><td><strong>Barrier &amp; transport</strong> バリア・透過</td><td>経上皮電気抵抗（TEER）、膜を通った薬物量</td><td>なし</td><td>○</td><td>中</td><td>商用で実運用</td></tr>
<tr><td>R7</td><td><strong>Electrophysiology / contraction</strong> 電気生理・収縮・線毛</td><td>発火、拍動、活動電位持続時間、線毛の打動</td><td>なし</td><td>△</td><td>中〜高</td><td>心臓は規制文脈で実運用</td></tr>
<tr><td>R8</td><td><strong>Omics</strong> オミクス</td><td>全遺伝子発現、単一細胞、タンパク質、エピゲノム</td><td>あり</td><td>×〜△</td><td><strong>高（1検体5万〜15万円の桁）</strong></td><td><strong>不可</strong></td></tr>
<tr><td>R9</td><td><strong>Spatial</strong> 空間</td><td>組織切片上の位置を保った測定</td><td>あり</td><td>×</td><td><strong>最高</strong></td><td><strong>不可</strong></td></tr>
<tr><td>R10</td><td><strong>Live imaging / lineage</strong> 経時観察・系譜</td><td>同じ個体を長時間追い、系譜を再構成</td><td>なし（光毒性）</td><td>×</td><td>高（人手）</td><td><strong>不可</strong></td></tr>
<tr><td>R11</td><td><strong>Sequencing-as-readout</strong> 配列カウント</td><td>集団の中で何が増えたかを配列で数える</td><td>あり</td><td>◎（<strong>分注不要</strong>）</td><td>1条件では最安</td><td>大規模に強い</td></tr>
<tr><td>R12</td><td>Flow / physical 流体・物理</td><td>流量・圧力・酸素分圧</td><td>—</td><td>—</td><td>—</td><td><b>〔提案〕</b> 摂動側の設定として扱われるのが普通</td></tr>
</tbody></table>

<p><strong>この表から導かれる要点（<b>〔提案〕</b> ）</strong></p>

<p><b>〔提案〕</b> 形態・膨潤、レポーター、分泌物の3層は非破壊・低価格・自動化を両立しやすい。画像解析は時間と安定性が課題。オミクスと空間解析は少数検体の詳細評価に向く。</p>

<p><strong>実例（<b>〔事実〕</b> ）</strong></p>

<p>• <strong>形態・膨潤</strong>：嚢胞性線維症の腸オルガノイドで、96穴に1穴30〜80個、約1時間のライブ撮像で膨潤をAUCとして定量。患者12検体から週あたり約1,200データ点。<strong>実際の処方判断に使われた数少ない例。</strong></p>

<p>• <strong>レポーター＋ATP</strong>：肝毒性で、ATP測定に蛍光標識胆汁酸の輸送を足して<strong>感度88.7%・特異度88.9%</strong>（238剤）。著者自身が「免疫介在性の肝障害は捉えられない」と明記。</p>

<p>• <strong>ハイコンテント画像</strong>：腎毒性スクリーニングで、近位尿細管マーカーの体積を指標に承認薬ライブラリを評価。シスプラチン5 µM 1週間で41%減、<strong>イリノテカンはシスプラチンより強く傷害</strong>、イマチニブが保護。<strong>96穴1枚の撮像に約6時間。</strong></p>

<p>• <strong>画像でしか見えないもの</strong>：中脳オルガノイドでは、神経毒がドパミン神経だけを低濃度で選択的に減らす。<strong>ATP測定ではこれが見えない。</strong></p>

<p>• <strong>分泌物</strong>：ある受託企業は2025年以降、主たる読み出しを撮像からサイトカイン測定に移した。別の企業は上清のサイトカインを最大50〜100種多重測定して販売している。<strong>肝臓の既存市場の大半は代謝安定性測定とCYP誘導試験であり、これも分泌物・代謝の層である。</strong></p>

<p>• <strong>バリア</strong>：腸上皮の単層で、TEER・細胞数・増殖を測り、<strong>IC15とCmaxの比が20倍未満なら陽性</strong>と判定する消化管毒性試験が商用提供されている。</p>

<p>• <strong>患者層別化の精度</strong>：患者由来腫瘍オルガノイドの臨床相関について、感度100%・特異度93%・陽性的中率88%・陰性的中率100%という報告（転移性消化器がん、2018）、イリノテカン単剤で正解率80%・5-FU＋イリノテカンで83.3%だが<strong>5-FU＋オキサリプラチンでは相関しなかった</strong>という報告（2019）がある。<strong>定量的な臨床比較をした研究は数本のみで、FDA承認のオルガノイド薬剤感受性試験は存在しない。</strong></p>

<h3>4-2. 2025〜2026年に可能になった3Dの手法</h3>

<p><b>〔事実〕</b> ここ2年で、<strong>「3Dのまま、1細胞の分解能で測る」</strong>手法が実際に動き始めた。これは従来「3Dは平均しか測れない」とされていた制約を外すものであり、<strong>本資料で最も新しい部分</strong>である。</p>

<table><thead><tr><th>手法（EN）</th><th>発表</th><th>何ができるようになったか</th><th>何に効くか</th><th>限界（著者自身の記載）</th></tr>
</thead><tbody><tr><td><strong>3D Cell Painting</strong>（3Dでの形態プロファイリング）</td><td>Nature Communications、2026-10-21報道。ウプサラ大学ほか、AstraZenecaが他施設での再現を担当</td><td>スフェロイドを透明化して深部の1細胞まで撮り、<strong>抗がん剤52剤</strong>の形態指紋を比較。<strong>平面培養ではほぼ同一に見えた5-FUとオラパリブが3Dでは明確に分離し、その差は1細胞単位の解析でしか出なかった</strong>（球全体の平均では消える）</td><td><strong>作用機序の解明</strong>（どの薬とどの薬が似ているか）。出力が低次元のベクトルなので、機械学習の学習データとして素性が良い</td><td>がん細胞株2種のみ。患者由来オルガノイドへの適用は今後の課題</td></tr>
<tr><td><strong>AIによる3Dハイコンテント解析（HCS-3DX）</strong></td><td>Nature Communications 2025（DOI 10.1038/s41467-025-63955-5）</td><td>AIセグメンテーションで<strong>3D構造の中の1細胞分解能</strong>に到達。患者由来試料を<strong>最大100検体同時解析</strong>。小児脳腫瘍の微小腫瘍モデルで臨床検体の検証が進行</td><td>画像を読み出しにする全用途の高速化・標準化</td><td><b>〔提案〕</b> 性能数値は原著本文で要確認（本資料は報道・書誌レベル）</td></tr>
<tr><td><strong>ラベルフリーの経時撮像＋AI</strong></td><td>OrBITS（Cell Oncol 2022）を起点に、2026年のNeurIPSにも縦断的明視野撮像による3Dスクリーニングが採択</td><td>染色せずに、<strong>明視野の画像だけで Z′ 0.69〜0.80</strong>。増殖停止と細胞死を区別できる</td><td><strong>非破壊で安い全数測定。</strong> 自動化の入口</td><td><b>〔事実〕</b> 完全なラベルフリーには至っておらず、生死色素による補正が必要</td></tr>
<tr><td><strong>3D多電極アレイ（3D-MEA）</strong></td><td>Advanced Science 12(39):e04913、2025-09-12</td><td><strong>脳オルガノイド10個を同時に、培養器の中で電気活動として記録。</strong> SCN2A変異患者由来は<strong>100 Hz超で発火</strong>（正常は1〜3 Hz）。カルバマゼピンで発作様活動が抑制され、クロバザムは無効</td><td><strong>中枢の機能そのもの</strong>（てんかん、発作リスク）の評価</td><td>10分を超える連続投与で隣室へ約10%漏れる／<strong>オルガノイド中心部が壊死して外側の電極からしか記録できない</strong>／n=5で小規模</td></tr>
<tr><td><strong>96ウェルでの収縮＋カルシウム＋膜電位の同時測定</strong></td><td>商用装置（2024〜2025年の製品）</td><td>3D組織の収縮を動画で測りながら、蛍光でカルシウムと膜電位を同時に取る（蛍光は最大1536ウェル）</td><td><strong>心毒性</strong>（QT延長、不整脈リスク）</td><td>3D組織に適用する際の電極・光路の制約</td></tr>
<tr><td><strong>ライトシートによる長時間の系譜追跡</strong></td><td>Nature Communications 13:4864（2022）を基盤に継続</td><td><strong>10分間隔で約4日</strong>撮り続け、<strong>最大5世代の系譜樹</strong>を再構成。固定後の染色と突き合わせられる</td><td><strong>「作り方」そのものの理解</strong>。分化プロトコルの最適化</td><td><strong>200 µmを超えると撮れない</strong>／手作業の修正が1データセットあたり数分〜2時間</td></tr>
</tbody></table>

<p><b>〔提案〕</b> <strong>この5つを並べると、観測側の構図が見える。</strong> 安い層（ラベルフリー）で全数を測り、中間の層（3D Cell Painting、画像AI）で作用機序まで取り、機能が本体の臓器（脳・心）だけ専用装置（MEA、収縮計測）を使う。オミクスと空間解析は、選ばれた少数検体にだけ使う。この三層構成が、現時点で最も合理的である。</p>

<h2>総括：4工程で今できること、できないこと</h2>

<table><thead><tr><th>工程</th><th>今できること（<b>〔事実〕</b> ）</th><th>できないこと（<b>〔事実〕</b> として報告されている限界）</th></tr>
</thead><tbody><tr><td><strong>① 編集</strong></td><td>原因遺伝子が分かる疾患の細胞を作る。アイソジェニック対照を揃える。レポーターを埋め込む。クローン単離を自動化する（効率約60%）。1,000株規模の遺伝型解析</td><td>エピゲノム疾患、加齢そのもの、ヘテロ接合の安定取得、必須遺伝子のKO。共通の出荷規格は未確立。大欠失を見逃した報告は13株中2株。</td></tr>
<tr><td><strong>② 分化</strong></td><td>臓器ごとのプロトコルは公開済み。腎21日・腸30日以内は装置に載る。モルフォゲン探索で新しい細胞種に到達できる。参照アトラスで品質を数値化できる</td><td>細胞組成の一致（自動化されたのは培地交換のタイミング）。成熟（iPS由来は胎児段階）。<strong>灌流を持つ血管化は存在しない。</strong> 網膜200日はスケールしない</td></tr>
<tr><td><strong>③ 摂動</strong></td><td>化合物・遺伝子操作・病原体・環境の4種をすべて実施できる。自動装置で2,802化合物・Z′&gt;0.7の実績。既知系列の化合物をその場で合成し、生物評価と往復させた実例</td><td>免疫介在性の反応（細胞を足さない限り）。体内の薬物動態。<strong>任意の構造を希望の純度・数量・納期・価格で作ること</strong></td></tr>
<tr><td><strong>④ 観測</strong></td><td>非破壊・安価・自動化を同時に満たす3層（形態／レポーター／分泌物）。画像で細胞種別の変化。2025〜26年に3Dのまま1細胞分解能。実際の処方判断に使われた読み出しが1つ存在する</td><td>オミクス・空間解析をスクリーニングの読み出しにすること（単価が2〜3桁高い）。<strong>FDA承認のオルガノイド薬剤感受性試験は存在しない</strong></td></tr>
</tbody></table>

<p><b>〔提案〕</b> <strong>全体を貫く結論を一つ挙げるなら。</strong> 成功している事例に共通しているのは規模ではなく、<strong>「その臓器・その疾患の機能そのものを、安く・速く・定量的に測れる読み出しを1つ見つけたこと」</strong>である。膵がんで1,172剤を回した研究は、標準治療を超える薬を出せなかった。一方、嚢胞性線維症で膨潤という1つの指標を確立した研究は、実際の処方を変えた。</p>

<h2>用語集 / Glossary</h2>

<table><thead><tr><th>用語（EN）</th><th>日本語</th><th>説明</th></tr>
</thead><tbody><tr><td>iPS cell</td><td>iPS細胞</td><td>体細胞を初期化して、どの細胞にもなれる状態に戻した細胞</td></tr>
<tr><td>Organoid</td><td>オルガノイド</td><td>幹細胞から試験管内で作る、臓器の構造と機能を部分的に持つ立体組織</td></tr>
<tr><td>Assembloid</td><td>アセンブロイド</td><td>別々に作ったオルガノイドや細胞種を融合・統合した標本</td></tr>
<tr><td>CRISPR-Cas9</td><td>クリスパー・キャス9</td><td>ゲノムの狙った配列を切る遺伝子編集の道具</td></tr>
<tr><td>gRNA (guide RNA)</td><td>ガイドRNA</td><td>どの配列を狙うかを決める短いRNA</td></tr>
<tr><td>RNP electroporation</td><td>RNP電気穿孔</td><td>Cas9タンパク質と合成gRNAの複合体を、電気で細胞に入れる標準的な方法</td></tr>
<tr><td>Knockout (KO) / Knock-in (KI)</td><td>ノックアウト／ノックイン</td><td>遺伝子を機能しないようにする／狙った配列を入れる</td></tr>
<tr><td>Isogenic control</td><td>アイソジェニック対照</td><td>1か所の遺伝子だけが違い、他は同一の細胞株。純粋な比較対照になる</td></tr>
<tr><td>Clonal line</td><td>クローン株</td><td>1個の細胞から増やした、遺伝型の揃った株</td></tr>
<tr><td>Mosaic organoid</td><td>モザイクオルガノイド</td><td>1つのオルガノイドの中に、異なる改変をもつ細胞が混在する状態</td></tr>
<tr><td>Zygosity (homo / hetero / hemizygous)</td><td>接合性</td><td>両アレルが変異／片方だけ変異／片方が丸ごと欠落</td></tr>
<tr><td>Off-target</td><td>オフターゲット</td><td>狙っていない場所が編集されること</td></tr>
<tr><td>Karyotyping</td><td>核型分析</td><td>染色体の数と形を見る検査。約5 Mb以下の異常は見逃す</td></tr>
<tr><td>Conditional knockout</td><td>条件付きノックアウト</td><td>必要なときだけ遺伝子を壊す仕組み。生存に必須な遺伝子を扱える</td></tr>
<tr><td>Epigenome / imprinting</td><td>エピゲノム／インプリンティング</td><td>DNA配列を変えずに遺伝子の読まれ方を決める修飾／父母どちらから来たかで働き方が変わる仕組み</td></tr>
<tr><td>Reprogramming</td><td>初期化</td><td>体細胞をiPS細胞に戻すこと。この過程でエピゲノムがリセットされる</td></tr>
<tr><td>Differentiation</td><td>分化</td><td>幹細胞を目的の細胞種に変えること</td></tr>
<tr><td>Germ layer</td><td>胚葉</td><td>発生の最初の3系統（内胚葉・中胚葉・外胚葉）。どの臓器になるかの大分類</td></tr>
<tr><td>Morphogen</td><td>モルフォゲン</td><td>濃度勾配で細胞の運命を決めるシグナル分子（WNT、BMPなど）</td></tr>
<tr><td>Transcription factor (TF)</td><td>転写因子</td><td>遺伝子の読まれ方を直接決めるタンパク質。入れると細胞の身分を指定できる</td></tr>
<tr><td>ECM / Matrigel</td><td>細胞外基質／マトリゲル</td><td>オルガノイドを包む足場。マトリゲルはマウス腫瘍由来でロット差が大きい</td></tr>
<tr><td>Reference atlas (HEOCA / HNOCA)</td><td>参照アトラス</td><td>多数の公開データを統合した細胞種の地図。品質の物差しになる</td></tr>
<tr><td>On-target rate</td><td>オンターゲット率</td><td>作った細胞が、本物の細胞種にどれだけ当たっているかの割合</td></tr>
<tr><td>Release specification</td><td>出荷規格</td><td>製品として出してよいかを決める合格基準。オルガノイドでは未確立</td></tr>
<tr><td>Perturbation</td><td>摂動</td><td>細胞に加える刺激。化合物・遺伝子操作・病原体・物理化学的環境の4種</td></tr>
<tr><td>Readout</td><td>読み出し</td><td>実験結果として実際に数値化する観測項目</td></tr>
<tr><td>Destructive assay</td><td>破壊的な測定</td><td>測ると細胞が使えなくなる測定</td></tr>
<tr><td>ATP assay</td><td>ATP測定</td><td>生きている細胞の総量を発光で測る方法</td></tr>
<tr><td>Z′ (Z-prime) factor</td><td>Z′値</td><td>陽性・陰性対照がどれだけきれいに分かれるかの指標。0.5以上で実用、0.4以下は不可</td></tr>
<tr><td>IC50 / IC15</td><td>IC50／IC15</td><td>反応を50%／15%抑える薬剤濃度</td></tr>
<tr><td>AUC</td><td>曲線下面積</td><td>用量反応や経時変化を1つの数値に要約する方法</td></tr>
<tr><td>Cmax</td><td>最高血中濃度</td><td>臨床で薬を投与したときの血中濃度の最大値。毒性判定の基準になる</td></tr>
<tr><td>High-content imaging</td><td>ハイコンテント撮像</td><td>自動顕微鏡で多数の穴を撮り、画像から多数の特徴量を数値化する方法</td></tr>
<tr><td>Label-free</td><td>ラベルフリー</td><td>染色も蛍光標識もせず、明視野の画像だけで判断する方法</td></tr>
<tr><td>Cell Painting</td><td>セルペインティング</td><td>決まった色素で細胞の各部位を染め、形態特徴をベクトル化して薬の「指紋」を作る手法</td></tr>
<tr><td>Tissue clearing</td><td>組織透明化</td><td>組織を光が通るようにして、立体の内部まで撮れるようにする処理</td></tr>
<tr><td>Reporter / luciferase</td><td>レポーター／ルシフェラーゼ</td><td>測りたいイベントを光に変える仕組み／発光する酵素</td></tr>
<tr><td>Forskolin-induced swelling</td><td>フォルスコリン膨潤試験</td><td>CFTRチャネルを開き、腸オルガノイドが膨らむ速さを測る試験</td></tr>
<tr><td>TEER</td><td>経上皮電気抵抗</td><td>上皮の隙間がどれだけ閉じているかを電気抵抗で測る。バリア機能の指標</td></tr>
<tr><td>Transwell</td><td>トランスウェル</td><td>底が多孔膜のカップ。膜の上下を分けて薬の通過量を測れる</td></tr>
<tr><td>Multi-electrode array (MEA)</td><td>多電極アレイ</td><td>多数の電極で神経や心筋の電気活動を同時に記録する装置</td></tr>
<tr><td>APD (action potential duration)</td><td>活動電位持続時間</td><td>心筋の興奮が続く時間。延びると不整脈リスク</td></tr>
<tr><td>scRNA-seq</td><td>単一細胞RNA-seq</td><td>細胞を1個ずつに分けて、細胞ごとの遺伝子発現を測る方法</td></tr>
<tr><td>ATAC-seq</td><td>ATAC-seq</td><td>ゲノムのどの領域が開いているか（読まれやすいか）を測る方法</td></tr>
<tr><td>Spatial transcriptomics</td><td>空間トランスクリプトーム</td><td>組織切片の位置情報を保ったまま遺伝子発現を測る方法</td></tr>
<tr><td>Barcode / pooled screen</td><td>バーコード／プールスクリーン</td><td>対象を区別する短い既知配列／それらを混ぜて一括評価する実験</td></tr>
<tr><td>sgRNA counting</td><td>sgRNAカウント</td><td>生き残った集団でどの改変が増えたかを配列で数える読み出し</td></tr>
<tr><td>PDO (patient-derived organoid)</td><td>患者由来オルガノイド</td><td>患者の組織からそのまま作ったオルガノイド</td></tr>
<tr><td>PHH</td><td>初代ヒト肝細胞</td><td>ヒト肝臓から取り出した肝細胞。肝アッセイの現行標準</td></tr>
<tr><td>CYP (cytochrome P450)</td><td>シトクロムP450</td><td>薬を分解する肝臓の酵素群</td></tr>
<tr><td>ADME / DMPK</td><td>薬物動態</td><td>吸収・分布・代謝・排泄。経口薬の設計に必須</td></tr>
<tr><td>Metabolic stability</td><td>代謝安定性</td><td>薬が肝臓でどれくらいの速さで壊されるか</td></tr>
<tr><td>GalNAc-siRNA / ASGR1</td><td>GalNAc型siRNA／ASGR1</td><td>肝細胞に取り込ませる糖鎖を付けたsiRNA／その受容体</td></tr>
<tr><td>AAV capsid / LNP</td><td>AAVキャプシド／脂質ナノ粒子</td><td>遺伝子を運ぶウイルスの殻／mRNAなどを運ぶ脂質の粒子</td></tr>
<tr><td>Retrosynthesis</td><td>逆合成</td><td>欲しい分子から出発原料へさかのぼって作り方を考えること</td></tr>
<tr><td>Sensitivity / specificity</td><td>感度／特異度</td><td>当てるべきものを当てる率／外すべきものを外す率</td></tr>
<tr><td>PPV / NPV</td><td>陽性的中率／陰性的中率</td><td>陽性（陰性）と言ったときに、それが当たっている率</td></tr>
<tr><td>Edge effect</td><td>エッジ効果</td><td>プレート外周の穴だけ結果がずれる現象</td></tr>
<tr><td>Liquid handler</td><td>液体分注ロボット</td><td>分注を自動で行う装置</td></tr>
<tr><td>96 / 384 / 1536-well plate</td><td>96／384／1536穴プレート</td><td>1枚に並ぶ穴の数。多いほど多条件を試せるが1穴は小さい</td></tr>
<tr><td>Organoid Standards Initiative (OSI)</td><td>オルガノイド標準化イニシアチブ</td><td>韓国MFDSと成均館大学による標準化の取り組み。臓器別ガイドラインを刊行</td></tr>
</tbody></table>

