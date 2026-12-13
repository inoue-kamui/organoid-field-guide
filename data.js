const raw=`
0.0 Vision
オルガノイド実験を自動化し、仮想実験へ|From automated organoid experiments to virtual experiments
遺伝疾患の細胞バンクを起点に、4工程を一貫して自動化する。介入前の状態と介入後の変化を結び、組織の応答を予測するワールドモデルを構築する。|Start with a genetic disease cell bank. Automate all four stages and link each tissue’s initial state to its response. Use those records to build a world model of tissue dynamics.
編集/分化/摂動/観測/データ蓄積/ワールドモデル|Edit/Differentiate/Perturb/Observe/Accumulate data/World model
変異株と対照株のバンク/臓器別の生産と保存/自動実験/機能と形態の経時変化/株・組織・介入・反応の履歴/未測定条件の応答予測|Variant and control lines/Tissue production and storage/Automated experiments/Function and morphology over time/Linked histories of state, exposure and response/Predictions for unmeasured conditions
井上の長期構想。最終的には実物のオルガノイドを使わずに判断できる範囲を広げる。全工程の統合と予測性能は未実証。|Inoue’s long-term vision is to make more decisions without physical organoids. Integration and predictive performance remain unproven.

1.1 CRISPR–Cas9
編集の目的を、機能・配列・時間で分ける|Three dimensions of editing: function, sequence and timing
KOとKIは配列への変更を表す。発現量の制御や条件依存性は別の軸であり、観測される表現型の意味が異なる。|KO and KI describe changes to DNA. Expression level and timing are separate dimensions that change how a phenotype is interpreted.
区分/変わるもの/検証する仮説/解釈の限界|Class/What changes/Hypothesis/Interpretation limit
ノックアウト（KO）/遺伝子機能の喪失/機能喪失と表現型の関係/生存・分化に必須なら組織が成立しない|Knockout (KO)/Loss of gene function/Does loss explain a phenotype?/Essential functions can preclude tissue formation
ノックイン（KI）/疾患変異やレポーター配列/特定変異の寄与、細胞内イベント/接合性や背景変異の影響が残る|Knock-in (KI)/Variant or reporter sequence/Variant contribution or cellular events/Zygosity and background variation matter
CRISPRi・CRISPRa/転写の抑制・活性化/発現量に依存する効果/完全な機能喪失と同義ではない|CRISPRi and CRISPRa/Transcriptional repression or activation/Expression-dependent effects/Distinct from complete loss
条件付き機能喪失/機能が失われる時期/発生期と成熟後の役割/介入前の発生履歴に依存|Conditional loss/Timing of functional loss/Developmental versus mature roles/Prior development affects response
原資料 §1-1・1-6・3-1。アイソジェニック対照は背景差を抑えるが、株固有の差は残る。|Source §§1-1, 1-6 and 3-1. Isogenic controls reduce background differences. Clone effects remain.

1.2 Cell bank
繰り返す注文を、細胞株と組織の在庫で受ける|Bank recurring requests at two stages
既知の変異に需要が集中するなら、編集済み株を再利用できる。中間段階の組織も保存できれば、注文後の分化期間をさらに短縮できる。|Recurring demand for known variants could justify reusable lines. Banking intermediate tissue could shorten the remaining time after an order.
供給形態/想定需要/注文後に残る工程/成立条件|Supply model/Demand/Remaining work/Dependency
編集済み株の在庫/反復する単一遺伝子疾患/分化、品質確認、実験/株と対照の再現性|Banked lines/Recurring monogenic disease/Differentiation, QC and assay/Reproducible matched lines
中間組織の在庫/需要が見込める臓器と変異の組/最終分化、品質確認、実験/保存後の構成と機能の維持|Banked tissue/Recurring tissue–variant pairs/Final maturation, QC and assay/Composition and function survive storage
個別受注/患者固有変異、複数変異/編集、株の確立、分化、実験/個別の歩留まりと納期|Custom orders/Patient variants or combinations/Editing, line establishment, differentiation and assay/Order-specific yield and lead time
井上の二層構想。在庫層を2段階に分けて表示。需要頻度、保管費、廃棄率は未検証。|Inoue’s two-tier proposal. The inventory tier is shown at two stages. Demand, storage costs and write-offs are unknown.

1.3 Automation
自動化の実績は工程ごとに異なる|Automation evidence varies by stage
部分工程には大規模な実績がある。同じ編集株を使い、最終組織まで一貫して追跡した実績とは区別する。|Individual stages have scaled. The evidence comes from different systems and does not track a single edited line through the entire process.
工程/原資料評価/報告された実績/統合時の課題|Stage/Rating/Reported evidence/Integration gap
ガイド設計/L5/活性・修復結果の計算予測/細胞種で予測性能が変動|Guide design/L5/Activity and repair prediction/Cell-type dependence
細胞への導入/L4–5/プレート単位の装置化/企業公表値の独立検証|Delivery/L4–5/Plate-based instruments/Independent validation
クローン単離/L4/Yamaha CELL HANDLER、約60%/後続の株拡大に2〜4週間の例|Clone isolation/L4/Yamaha CELL HANDLER, ~60%/Subsequent expansion took 2–4 weeks in one study
遺伝型確認/L4–5/1,000株超の解析例/大きな構造変異の見落とし|Genotyping/L4–5/Over 1,000 clones analysed/Large structural changes may escape detection
拡大・維持/L4–5/NCATSで90株、280プレート/編集後の株間で増殖速度が異なる|Expansion/L4–5/NCATS reported 90 lines and 280 plates/Growth differs across edited clones
立体組織形成/L3/384穴での自動化例/患者由来がん組織とiPS由来の工程差|3D formation/L3/384-well automation/Tumour and iPSC models follow different paths
原資料の尺度　L5 定常運用、L4 実証、L3 部分自動、L2 研究、L1 手作業。Takahashi 2025、NCATS 2021、Bozal 2024。|Source scale: L5 routine, L4 demonstrated, L3 partial, L2 research, L1 manual. Takahashi 2025, NCATS 2021, Bozal 2024.

1.3 Quality
編集効率から完成品の歩留まりは読めない|Editing efficiency cannot predict final yield
対象細胞、株、組織のどれを数えているかで数字の意味が変わる。各報告の分母と対象を追う。|The unit of analysis changes from cells to clones to tissue. Each reported figure has a different denominator.
指標/報告値/対象・出典/解釈|Measure/Reported value/Scope and source/Interpretation
KO編集効率/>95%/EditCo Bioの自社公表/第三者による完成品評価ではない|KO editing efficiency/>95%/EditCo Bio claim/No independent final product assessment
クローニング効率/約60%/Takahashi et al. 2025/標的遺伝型を持つ株の割合とは異なる|Cloning efficiency/~60%/Takahashi et al. 2025/Does not measure desired genotype yield
単一細胞由来/96.3%/同報告での由来確認/目的の接合性とは別の指標|Single-cell origin/96.3%/Clonality in the same report/Separate from desired zygosity
ヘテロ接合/予測を下回る/1株・3遺伝子での比較/他の変異への一般化は未検証|Heterozygosity/Below expectation/One line and three genes/Generalisability unknown
大規模欠失/2株 ÷ 13株/91.2 kb、136 kbの欠失/全編集株の異常率に外挿できない|Large deletions/2 of 13 lines/91.2 kb and 136 kb deletions/No population-wide rate implied
補足調査『KO・iPS自動化』。Nature Communications 2023、doi:10.1038/s41467-023-40901-x。|Supplementary automation review. Nature Communications 2023, doi:10.1038/s41467-023-40901-x.

1.4 Disease scope
単一の変異で説明できる範囲を見極める|How much can one variant explain?
疾患名だけで再現性を判断できない。病態を決める要因と、組織に残る情報を照合する。|Model fidelity depends on the driver of disease and which information the tissue retains.
病態の型/例/単一編集の説明力/不足する情報|Mechanism/Examples/Single-edit scope/Missing information
単一遺伝子・細胞自律/嚢胞性線維症、酵素欠損/比較的高い/組織固有の機能と成熟度|Monogenic, cell-autonomous/Cystic fibrosis, enzyme deficiency/Relatively high/Tissue function and maturity
エピゲノム/Angelman、Prader–Willi/限定的/初期化で変化し得る刷り込み|Epigenetic/Angelman, Prader–Willi/Limited/Imprinting altered by reprogramming
炎症・線維化/炎症性腸疾患、肺線維症/上皮単独では限定的/免疫・間質との相互作用|Inflammatory or fibrotic/IBD, pulmonary fibrosis/Limited in epithelium alone/Immune and stromal interactions
時間・加齢/孤発性神経変性疾患/限定的/加齢の履歴|Age-dependent/Sporadic neurodegeneration/Limited/Ageing history
多因子/2型糖尿病/一要因のみ/多遺伝子背景と環境|Multifactorial/Type 2 diabetes/One component/Polygenic background and environment
臓器間・全身/心腎連関、門脈圧亢進/単一組織の範囲外/循環と臓器間フィードバック|Systemic/Cardiorenal interaction, portal hypertension/Beyond one tissue/Circulation and inter-organ feedback
原資料の6分類。疾患全体と、特定の表現型が再現できることを区別する。|Six categories from the source. A specific phenotype may be captured without modelling the entire disease.

1.5 Model choice
疾患モデルの5類型を比較する|Five disease model strategies
細胞の由来と病態の表し方を分ける。患者の背景を残す場合と、個々の変異の寄与を切り分ける場合では比較対象が変わる。|Cell origin and disease representation are separate choices. Preserving patient context and isolating a variant call for different comparisons.
類型/残る情報/比較対象/制約|Model/Retained information/Comparator/Constraint
患者組織由来（PDO）/病変の遺伝的背景/同一患者の正常組織/採取可能性と選択バイアス|Patient tissue (PDO)/Lesion background/Matched normal tissue/Access and selection bias
編集株/特定変異/同一背景の対照株/株固有の差|Edited line/Defined variant/Isogenic control/Clone effects
患者iPS由来/患者の遺伝的背景/他ドナーや修復株/初期化で失われる履歴|Patient iPSCs/Patient genetics/Other donors or corrected lines/Reprogramming effects
外因性モデル/刺激に対する応答/未介入群/自然経過との乖離|External exposure/Response to a stimulus/Unexposed tissue/May diverge from natural history
共培養・アセンブロイド/細胞間・組織間作用/各構成要素の単独系/構成差と解釈の複雑さ|Co-culture or assembloid/Cell or tissue interaction/Individual components/Composition and attribution
補足調査『疾患オルガノイドの作り方』2026.12.11。複数の類型が重なる場合がある。|Disease model review, 11 Dec 2026. Categories can overlap.

1.6 Drug discovery
編集を使う創薬判断は6つに分かれる|Six drug discovery questions for edited models
標的の検証と候補薬の選別では、同じ表現型を見ても結論が違う。|The same phenotype supports different conclusions in target validation and compound selection.
目的/比較軸/観測する差/判断|Purpose/Comparison/Readout/Decision
疾患の再現/変異株と対照株/機能の回復幅/候補薬の優先順位|Disease model/Variant and control/Functional rescue/Rank candidates
測定系の内蔵/レポーターと独立指標/信号と機能の一致/反復測定の妥当性|Reporter/Reporter and independent endpoint/Signal agreement/Assess repeat measurements
標的の検証/遺伝子機能喪失と薬理阻害/表現型の一致度/標的仮説の支持|Target validation/Gene loss and inhibition/Phenotype concordance/Assess target hypothesis
遺伝的背景/代謝・輸送・HLAの違い/感受性の分布/背景依存性|Genetic background/Metabolism, transport or HLA/Sensitivity distribution/Assess context effects
受容体と送達/受容体の状態/取り込みと機能の差/送達候補の比較|Receptor and delivery/Receptor state/Uptake versus function/Compare delivery candidates
時間依存性/発生期と成熟後/時期による表現型の差/機能が必要な時期|Timing/Development and maturity/Stage dependence/Identify timing of function
原資料 §1-6。薬理作用と遺伝学的作用が一致しても、他の作用機序は排除できない。|Source §1-6. Concordance does not exclude other mechanisms.

2.1 Differentiation
分化工程の共通部分と臓器別の分岐|Shared stages and tissue-specific branches
疾患ごとに分化法が一から変わるとは限らない。一方、編集した遺伝子が発生に必須なら、株を確立できても分化しない。|Diseases can share a tissue pathway. An edit affecting development may still block differentiation after a line is established.
段階/共通化の範囲/臓器・株による違い|Stage/Shared scope/Source of variation
0　未分化株の維持/多数の株を並行管理/増殖速度、未分化性|0　Maintenance/Parallel line management/Growth and pluripotency
1　胚葉への分岐/内胚葉、中胚葉、神経外胚葉など/発生系譜|1　Lineage/Endoderm, mesoderm, neuroectoderm/Developmental origin
2　位置情報/前後軸・背腹軸の考え方/領域固有の細胞運命|2　Patterning/Anterior–posterior and dorsal–ventral axes/Regional identity
3　分化・成熟/臓器別の要件が大きい/細胞組成、成熟期間、機能|3　Maturation/Organ-specific requirements/Composition, time and function
4　立体形成/構造と足場の評価/形状、材料、組織間相互作用|4　3D formation/Structure and matrix assessment/Shape, material and interactions
5　品質確認/ロットの合否判定/用途別の基準と許容差|5　Quality/Batch acceptance criteria/Application-specific tolerances
原資料 §2-1、網羅戦略調査。6項目は工程の整理であり、立体化の時期は系によって異なる。|Source §2-1 and coverage review. This is a conceptual breakdown. Timing of 3D formation varies.

2.2 Tissue map I
臓器別比較 ①　期間と均一性|Tissue comparison I · time and heterogeneity
原資料は期間、組成のばらつき、成体由来モデルとの競合、自動化実績で難易度を評価。難易度は調査時点の見立て。|The source rates difficulty by duration, composition drift, adult-model alternatives and automation evidence. Ratings are judgements.
組織/期間例/自動化の範囲/難度/解釈上の注意|Tissue/Duration/Automation/Difficulty/Caveat
中脳/42〜49日/AMOで作製から透明化まで/低〜中/提供時点が90〜97日の例もある|Midbrain/42–49 d/AMO production through clearing/Low–mid/Delivery can be at day 90–97
前脳・皮質/40〜43日/ORCAで4万個超を同時培養/中/中脳より不均一と報告|Forebrain/40–43 d/ORCA, over 40,000 in parallel/Mid/More heterogeneous than midbrain
腎臓/約21日/分化全体の自動化例/低〜中/16種以上の細胞の比率が変動|Kidney/~21 d/Full differentiation example/Low–mid/Proportions of 16+ cell types vary
腸/30日以内/成体由来で株単離の実証/中/成体由来で約1週間の樹立例|Intestine/≤30 d/Clone isolation in adult tissue/Mid/Adult cultures established in ~1 week
肝臓/肝細胞様で21日/平面培養の分化/中〜高/増殖と代謝機能の両立が課題|Liver/21 d for hepatocyte-like cells/2D differentiation/Mid–high/Growth and metabolism can diverge
原資料 §2-2。期間は個別例。樹立日、機能成熟日、出荷日は異なる。腎臓はCzerniecki et al., Cell Stem Cell 2018。|Source §2-2. Establishment, maturity and delivery differ. Kidney example from Czerniecki et al., Cell Stem Cell 2018.

2.2 Tissue map II
臓器別比較 ②　細胞と立体組織の差|Tissue comparison II · cells versus tissues
心筋細胞の自動生産と、立体構造を持つ心臓オルガノイドの自動生産では実証の単位が異なる。|Automating cardiomyocyte production and producing a structured cardiac organoid are different achievements.
組織/期間例/自動化の範囲/難度/論点|Tissue/Duration/Automation/Difficulty/Issue
気道・肺/28日以上/原資料で未確認/高/機能的成熟の判定|Airway and lung/≥28 d/Unconfirmed/High/Functional maturity
膵臓/記載なし/AIによる分化探索の企業例/高/糖応答性インスリン分泌|Pancreas/Unspecified/Commercial AI research/High/Glucose-responsive insulin secretion
心臓/記載なし/2D心筋細胞で実績/高/3D一貫自動化は未確認|Heart/Unspecified/2D cardiomyocytes/High/Integrated 3D process unconfirmed
網膜/成熟200日超/培地交換の半自動化/非常に高い/長期の設備占有|Retina/>200 d to maturity/Semi-automated feeding/Very high/Long occupancy
脊髄・血管・脈絡叢/順に30〜75日、5日、30日/原資料で未確認/中〜高/血管は構成要素にもなる|Spinal cord, vessels, choroid plexus/30–75, 5 and 30 d respectively/Unconfirmed/Mid–high/Vessels can be components
原資料 §2-2。「未確認」は調査範囲での記載。技術が存在しないとの断定はできない。|Source §2-2. Unconfirmed means no example identified in this review.

2.3 Quality
分化の品質を変える4つの方向と2つの評価軸|Four routes to quality and two ways to assess it
目的細胞の有無、立体配置、機能、製造の再現性を個別に捉える。|Cell identity, spatial organisation, function and repeatability are separate properties.
観点/比較する属性/原資料の報告・限界|Approach/Property/Evidence and limitation
足場/材料由来のロット差/合成材料と生体由来基質の同等性は用途依存|Matrix/Material variability/Equivalence depends on application
モルフォゲン探索/発生系譜の範囲/神経系で14種の修飾因子を比較。成熟度に限界|Morphogen screens/Lineage coverage/14 modifiers in neural work. Maturity remained limited
転写因子/細胞運命の指定/血管で約3週間から5日の報告。構造は別評価|TF programming/Cell identity/Vessel example from ~3 weeks to 5 days. Structure requires assessment
アセンブロイド/組織間の相互作用/各構成要素のばらつきが重なる|Assembloids/Tissue interactions/Component variability compounds
参照アトラス/細胞種の一致率/参照集団で一致率が変わる|Atlas/Identity match/Depends on reference population
出荷規格/機能とロットの合否/韓国OSIの腸の例。全臓器共通の閾値は未確立|Release criteria/Function and acceptance/Intestinal OSI example. No universal cutoff
原資料 §2-3。Paşca研究室 2024、Gong et al. 2025。|Source §2-3. Paşca lab 2024, Gong et al. 2025.

2.3 Atlas
細胞種の一致率は、参照の取り方で変わる|Cell identity depends on the reference
HEOCAは9臓器・806,646細胞を統合。腸オルガノイドでは、由来ごとに目的細胞種への一致率が異なる。|HEOCA covers 806,646 cells across nine organs. Intestinal cell identity varies by source.
アトラス/対象/報告値/読み方|Atlas/Source/Reported figure/Interpretation
HEOCA/成体幹細胞由来の腸/約98%/目的細胞種との一致|HEOCA/Adult stem cell intestine/~98%/Target identity match
HEOCA/胎児由来の腸/約91%/目的細胞種との一致|HEOCA/Fetal intestine/~91%/Target identity match
HEOCA/iPS・ES由来の腸/中央値23〜84%/参照の選択で変動|HEOCA/iPSC and ESC intestine/Median 23–84%/Varies by reference
HNOCA/神経系・26プロトコル/約177万細胞/免疫・内皮などの欠落を評価|HNOCA/Neural, 26 protocols/~1.77 million cells/Identifies missing immune and endothelial cells
網羅戦略調査。細胞種の一致率は機能の達成率や製造歩留まりを表さない。HNOCA集計は調査資料の版に依存。|Coverage review. Identity match does not measure function or yield. HNOCA counts reflect the version cited.

3.1 Perturbation
4種類の介入が答える問い|Four classes of perturbation
薬剤候補の順位、標的仮説、組織の応答、環境依存性を分けて記録する。|Separate compound ranking, target hypotheses, biological responses and environmental dependence.
分類/対象/創薬での判断/報告例・限界|Class/Scope/Decision/Example or limitation
化合物/承認薬、標的薬、併用/感受性と毒性の比較/膵がんで1,172剤、別の自動化例で2,802化合物|Compounds/Approved agents, targeted drugs, combinations/Sensitivity and toxicity/1,172 drugs in pancreatic cancer, 2,802 compounds in a separate study
遺伝子/機能喪失、抑制、活性化/標的の妥当性/腸・胃モデルで大規模研究|Genetic/Loss, repression, activation/Target validity/Large intestinal and gastric studies
生物学的因子/免疫応答、炎症、感染関連の病態/免疫療法等の評価/免疫成分の有無で解釈が変わる|Biological/Immune, inflammatory and infection-related contexts/Immunotherapy assessment/Depends on immune composition
物理化学的環境/力学的特性、組織環境/環境に依存する表現型/材料や構成差が交絡する|Physical and chemical/Mechanics and tissue context/Context-dependent phenotype/Materials and composition can confound
原資料 §3-1の分類。Xu et al., Life Medicine 2025の2,802化合物は129プレートでZ′ > 0.7。|Source §3-1. Xu et al., Life Medicine 2025 reported Z′ > 0.7 across 129 plates for 2,802 compounds.

3.1 Controls
比較対象によって結論が変わる|The comparator defines the claim
遺伝型、患者差、製造ロット、体内曝露を分ける。血中濃度は解釈の基準であり、生物学的対照とは役割が違う。|Genotype, patient, batch and exposure are distinct. Blood concentration provides clinical context rather than a biological control.
比較対象/主な用途/区別する差|Comparator/Use/Distinction
同一背景の非編集株/遺伝子の影響/背景変異と目的変異|Isogenic unedited line/Gene effect/Background versus variant
同一患者の正常組織/腫瘍由来モデル/患者間差と病変差|Matched normal tissue/Tumour model/Patient versus lesion
Cmaxとの比/毒性の解釈/体外反応濃度と血中曝露|Ratio to Cmax/Toxicity context/In vitro activity versus blood exposure
独立クローン/原資料では2〜3株の例/クローン固有の偏り|Independent clones/Source example of 2–3 lines/Clone-specific variation
同一バッチの組織/候補の比較/製造回と介入の違い|Same-batch tissue/Candidate comparison/Batch versus intervention
原資料 §3-1。腸毒性でIC15 ÷ Cmaxが20未満を陽性とした例。用途横断の閾値ではない。|Source §3-1. One intestinal study used IC15 ÷ Cmax below 20 as positive. This threshold is study-specific.

3.2 Compound supply
合成の自動化と、必要な化合物の供給能力|Automated synthesis and compound availability
Chemify関連の研究は既知系列の反復改良を示す。任意の構造について純度、必要量、納期、価格が成立するかは未確認。|Research associated with Chemify supports iteration within known series. Purity, quantity, timing and price for arbitrary structures remain open.
報告/実証内容/判断できないこと|Report/Demonstration/Open question
Science 2019/3分子の生成物、収率、純度を評価/未知系列への適用範囲|Science 2019/Product, yield and purity for three molecules/Transfer to new series
Science 2022/100分子の手順集、7台で50件超を実行/全依頼に対する達成率|Science 2022/100 procedures, over 50 runs on seven machines/Success across all requests
Nature Communications 2024/7種のセンサー、選定反応で25〜50反復/人手を含めた総費用|Nature Communications 2024/Seven sensor types, 25–50 repeats in selected reactions/Total cost including labour
Communications Biology 2026/マウス大腸がん組織の増殖試験で比較薬を上回る力価/ヒトでの奏効や生存利益|Communications Biology 2026/Higher potency than comparator in a mouse colon tumour model/Human response or survival
原資料 §3-2。合成と生物評価の反復例を、自社の実績と区別する。|Source §3-2. These are external demonstrations.

3.3 Bottlenecks
処理能力を制約する9つの要因|Nine constraints on throughput
装置の処理速度、組織が成熟する時間、比較に使えるデータの割合は別々に効く。|Instrument speed, biological time and the share of usable data constrain throughput separately.
分類/要因/原資料の例/結果への影響|Group/Constraint/Example/Effect
組織/サイズ差・融合/形状と個数が変動/反応量の比較が難しい|Tissue/Size and fusion/Shape and count drift/Response variability
配置/プレート位置/中央で約10%低い例/系統的な偏り|Position/Plate effects/~10% lower central signal in one study/Systematic bias
時間/撮像・分化/96穴で約6時間、網膜成熟200日超/設備占有|Time/Imaging and maturation/~6 h per 96 wells, retina >200 d/Occupancy
薬剤/供給・容器への吸着/必要量と実効曝露の差/公称濃度からのずれ|Drug/Supply and adsorption/Availability and material loss/Exposure uncertainty
区画/漏れ・汚染/隣室への移動、試料の欠損/条件間の独立性と欠測|Compartments/Leakage and contamination/Cross-talk and lost samples/Dependence and missing data
品質/出荷規格/用途別の合否基準が不足/ロット間比較の制約|Quality/Release criteria/Incomplete acceptance rules/Limited batch comparability
原資料 §3-3。数値は個別の装置・研究例に依存する。|Source §3-3. Figures are instrument- and study-specific.

3.4 Exposure
単回の終点測定では失われる5つの差|Five effects a single endpoint can miss
ワールドモデルでは薬剤名だけで介入を表現すると、異なる履歴が同じ入力になってしまう。|A compound identifier alone collapses distinct exposure histories into the same model input.
軸/比較/見落とす現象|Axis/Comparison/What gets lost
併用・順序/同時と逐次/順序依存性|Combination/Concurrent versus sequential/Order effects
時間/単回・反復・休止/遅延応答と回復|Time/Single, repeated or interrupted/Delay and recovery
耐性/初期と長期の集団/応答集団の構成変化|Resistance/Early versus late populations/Composition shifts
代謝/親化合物と代謝物/活性本体の違い|Metabolism/Parent versus metabolite/Active species
モダリティ/低分子、抗体、核酸、細胞療法/到達と薬理作用の違い|Modality/Small molecules, antibodies, RNA, cells/Delivery versus pharmacology
原資料 §3-4。入力への反映はモデル設計上の提案。|Source §3-4. Encoding these distinctions is a design proposal.

4.1 Readouts I
観測の12層 ①　生存・形態・画像|Twelve readout layers I · viability and imaging
全体の生存指標は細胞種ごとの脱落を隠す。画像解析は情報量が多い一方、同一親株でも信号分離が揺らぐ。|Bulk viability can hide selective cell loss. Imaging offers more detail but signal separation varies even among related clones.
層・指標/測定対象/破壊/自動化/費用感/実績・Z′|Layer/Signal/Destructive/Automation/Cost/Evidence or Z′
R1　ATP/生存細胞の総量の代理/有/◎/最安群/0.78|R1 ATP/Proxy for viable mass/Yes/◎/Lowest tier/0.78
R2　形態・膨潤/個数、面積、体積、膨潤速度/無/◎/最安群/明視野 0.69–0.80|R2 Morphology/Count, area, volume, swelling/No/◎/Lowest tier/Brightfield 0.69–0.80
R3　多項目画像/細胞種別の数・位置、核形状、DNA損傷/有/△/中/同一親株で0.596、0.034、0.285|R3 High-content imaging/Cell counts, position, nuclei, DNA damage/Yes/△/Mid/Sibling clones 0.596, 0.034, 0.285
R3b　無染色AI/生死・反応型の推定/無/◎/最安群/検証途上|R3b Label-free AI/Viability and response class/No/◎/Lowest tier/Under validation
R3c　3D Cell Painting/細胞ごとに数百〜数千の特徴/有/○/中〜高/検証途上|R3c 3D Cell Painting/Hundreds to thousands of features per cell/Yes/○/Mid–high/Under validation
自動化の原資料評価　◎ 高、○ 可能、△ 限定的、× 困難。費用は概算評価。Z′は対照群の分離度で、原資料の目安は0.5以上。|Source ratings: ◎ high, ○ feasible, △ limited, × difficult. Costs are estimates. Z′ measures control separation. Source benchmark ≥0.5.

4.1 Readouts II
観測の12層 ②　機能を経時的に捉える|Twelve readout layers II · functional dynamics
形態、レポーター、分泌物は、同じ組織の経過を追う候補。変化の機序を問う場合は、輸送や電気活動など機能固有の信号が必要になる。|Morphology, reporters and secretions can track the same tissue over time. Mechanistic questions may require specific transport or electrical signals.
層・指標/測定対象/破壊/自動化/費用感/実績|Layer/Signal/Destructive/Automation/Cost/Evidence
R4　レポーター/発現、輸送、生死を光に変換/設計次第/◎/低〜中/ライブラリ規模|R4 Reporters/Optical signals of expression, transport or survival/Varies/◎/Low–mid/Library scale
R5　分泌物・代謝/サイトカイン、代謝物、傷害指標/無/○/中/商用例|R5 Secretions/Cytokines, metabolites, injury markers/No/○/Mid/Commercial use
R6　バリア・輸送/経上皮電気抵抗、透過量/無/○/中/商用例|R6 Barrier/Resistance and transport/No/○/Mid/Commercial use
R7　電気生理・運動/発火、拍動、活動電位持続時間、線毛/無/△/中〜高/心臓領域で利用|R7 Physiology/Firing, beating, action potential duration, cilia/No/△/Mid–high/Cardiac applications
原資料 §4-1。◎ 高、○ 可能、△ 限定的。費用区分は概算。個別の商用例から全モデルの性能は推定できない。|Source §4-1. ◎ high, ○ feasible, △ limited. Cost tiers are estimates. Commercial examples are model-specific.

4.1 Readouts III
観測の12層 ③　分子・空間・系譜・物理量|Twelve readout layers III · molecular and spatial context
広い条件を比較する測定と、一部の組織から詳細な機序を読む測定では、費用構造も時間分解能も異なる。|Comparing many conditions and characterising selected tissues demand different budgets and temporal resolution.
層・指標/測定対象/破壊/自動化/費用感/用途・限界|Layer/Signal/Destructive/Automation/Cost/Use or limit
R8　オミクス/発現、タンパク質、エピゲノム/有/×〜△/5〜15万円/1検体の桁推定|R8 Omics/Expression, proteins, epigenome/Yes/×–△/¥50–150k/Estimate per sample
R9　空間解析/位置を保持した分子情報/有/×/最高群/大規模比較に制約|R9 Spatial/Molecules with location/Yes/×/Highest/Scale limits
R10　系譜/同一個体の長期変化/無/×/高/光毒性と人手|R10 Lineage/Longitudinal changes/No/×/High/Phototoxicity and labour
R11　配列カウント/集団構成の変化/有/◎/条件あたり低/多条件の比較|R11 Counts/Population shifts/Yes/◎/Low per condition/Large comparisons
R12　流体・物理/流量、圧力、酸素分圧/—/—/—/介入条件にもなる|R12 Physical/Flow, pressure, oxygen/—/—/—/Also exposure variables
原資料 §4-1。◎ 高、△ 限定的、× 困難。費用・自動化は原資料の評価であり、見積書ではない。|Source §4-1. ◎ high, △ limited, × difficult. Costs and automation are source estimates.

4.1 Evidence
観測の単位が、主張できる範囲を決める|The unit of observation bounds the claim
患者数、薬剤数、データ点、細胞数を区別する。大量の観測があっても独立した標本数は増えない場合がある。|Patients, compounds, data points and cells are different units. More observations need not mean more independent samples.
事例/観測指標/原資料の報告値/解釈の限界|Example/Endpoint/Reported result/Boundary
嚢胞性線維症・腸/膨潤の曲線下面積/12検体で週約1,200点/患者数と観測点は別|CF intestine/Swelling AUC/~1,200 points per week from 12 samples/Points differ from patients
腎臓/近位尿細管マーカー体積/41%減少の例/96穴撮像に約6時間|Kidney/Proximal tubule marker volume/41% decline in one example/~6 hours per 96 wells
中脳/ドパミン神経数/選択的な減少/全体のATPでは見えない|Midbrain/Dopamine neuron count/Selective loss/Masked in bulk ATP
肝臓/ATPと胆汁酸輸送/238剤で感度88.7%、特異度88.9%/免疫介在性障害は対象外|Liver/ATP and bile acid transport/238 drugs, 88.7% sensitivity, 88.9% specificity/Immune injury outside scope
分泌物/サイトカイン/最大50〜100種の商用例/項目数と予測力は別|Secretions/Cytokines/Commercial panels up to 50–100 markers/Panel size is not accuracy
原資料 §4-1、観測法調査。別々の研究の数値で、同一条件での性能比較ではない。|Source §4-1 and readout review. Separate studies with different conditions.

4.2 3D
3D観測で新たに識別できる差|What 3D measurements can distinguish
形態の平均、単一細胞の分布、機能の時系列では残る情報が異なる。|Tissue averages, cell distributions and functional trajectories retain different information.
手法/報告例/判別できる差/限界|Method/Example/Resolution/Boundary
3D Cell Painting/抗がん剤52剤/5-FUとオラパリブの細胞別形態差/がん細胞株2種のスフェロイド|3D Cell Painting/52 anticancer drugs/5-FU versus olaparib at cell level/Spheroids from two cancer lines
HCS-3DX/最大100検体/立体内の単一細胞/臨床検証途上|HCS-3DX/Up to 100 samples/Individual cells in 3D/Clinical validation ongoing
無染色経時画像＋AI/明視野Z′ 0.69–0.80/増殖停止と細胞死/教師データに依存|Label-free AI/Brightfield Z′ 0.69–0.80/Arrest versus death/Training data dependence
3D電極/脳組織10個を同時記録/群ごとの発火活動/モデル固有の実証|3D electrodes/10 neural tissues at once/Firing patterns/Model-specific
複合機能計測/96ウェル/収縮、カルシウム、膜電位/電極と光路の制約|Multimodal/96 wells/Contraction, calcium, voltage/Electrode and optics constraints
ライトシート/約4日、最大5世代/細胞系譜/深さと手動修正|Light sheet/~4 days, up to five generations/Cell lineage/Depth and manual correction
原資料 §4-2。HCS-3DX doi:10.1038/s41467-025-63955-5。初期報告を含むため全手法が2025年以降の初出ではない。|Source §4-2. HCS-3DX doi:10.1038/s41467-025-63955-5. Includes earlier foundational work.

5.0 Integration
4工程をつなぐ鍵は、同じ組織の履歴を残すこと|A linked history across all four stages
井上の構想では実験全体を自動化する。以下は、機器ごとに分かれた記録をワールドモデルの学習単位に変えるための設計案。|Inoue envisions end-to-end automation. This proposal links instrument records into training examples for a world model.
工程/既存の部分実証/紐づける情報/統合後に判別したいこと|Stage/Partial evidence/Linked record/Question after integration
01 編集/単離・遺伝型解析/親株、クローン、変異、対照、品質/変異と株固有差の寄与|Edit/Isolation and genotyping/Parent, clone, variant, control, QC/Variant or clone effect?
02 分化/一部臓器の自動化/組織ID、ロット、成熟度、細胞組成/開始状態の違い|Differentiate/Selected tissues/Tissue ID, batch, maturity, composition/How did baseline vary?
03 摂動/ライブラリ評価/候補ID、介入履歴、比較群/同じ状態での介入差|Perturb/Library studies/Candidate ID, history, comparator/How do interventions differ?
04 観測/画像・機能の自動計測/時刻、画像、機能値、欠測理由/予測誤差と測定誤差|Observe/Images and function/Time, images, function, missingness/Prediction or measurement error?
提案　失敗ロットも記録。破壊測定で別個体を使った場合は同一個体の時系列と区別する。|Proposal: retain failed batches and distinguish destructive measurements of sibling samples from true longitudinal records.

5.1 World model
介入後の状態を予測し、実測で更新する|Predict future tissue states and update from observations
目標は、同じ初期状態に異なる介入を与えた場合の応答分布を、時間軸に沿って比較できる仮想実験。|The goal is a virtual experiment comparing response distributions over time under alternative interventions from comparable starting states.
モデルの要素/内容/必要な区別|Component/Representation/Key distinction
初期状態 S₀/由来、遺伝型、細胞構成、成熟度、基準画像/組織差と測定系の差|Initial state S₀/Origin, genotype, composition, maturity, baseline image/Tissue versus measurement context
介入 A/候補、曝露履歴、比較条件/観測された履歴と仮想条件|Intervention A/Candidate, exposure history, comparator/Observed versus hypothetical
予測時点 Δt/基準からの経過時間/早期反応と遅延変化|Horizon Δt/Elapsed time/Early versus delayed effects
出力 P(Sₜ, Yₜ)/将来の状態と観測値の分布、対照との差/予測幅と実測変動|Output P(Sₜ, Yₜ)/Future state and readout distributions, contrast to control/Prediction intervals versus observed variation
実測との照合/予測誤差、適用範囲外の判定、モデル更新/学習用と独立検証用のデータ|Feedback/Error, out-of-scope flags and updates/Training versus independent tests
以下の3ケースは設計仮説。体外応答の予測が目的。因果効果や患者の治療成績には別の検証が必要。|Three proposed cases follow. Causal claims and patient outcomes require separate validation.

5.2 Case 01
腸｜変異ごとに機能回復の順位は変わるか|Intestine · does rescue ranking vary by variant?
嚢胞性線維症の腸モデルで、創薬研究者が追加検証に回す候補を選ぶ。|A discovery scientist prioritises candidates for further study in intestinal cystic fibrosis models.
項目/モデル設計案/判断との関係|Element/Model proposal/Decision link
入力/遺伝型、基準面積、成熟度、候補と曝露履歴、予測時点/初期サイズや自然成長を区別|Input/Genotype, baseline area, maturity, exposure history and horizon/Separate size and growth effects
出力/膨潤曲線、曲線下面積、対照との差と予測区間/どの変異で回復幅が大きいか|Output/Swelling curve, AUC, contrast and interval/Identify variant-specific rescue
比較/未介入群、同一背景の対照株、従来の平均順位/変異情報を入れた追加価値|Baseline/Untreated, isogenic and mean ranking/Value of variant information
検証/ドナー・変異を単位に保留し、曲線誤差と順位相関を評価/未知変異で不確実なら実測へ|Test/Hold out donors and variants. Measure curve error and rank correlation/Measure uncertain variants
提案 01　膨潤の予測から患者ごとの処方判断には直結しない。|Proposal 01. Predicted swelling alone cannot determine individual treatment.

5.3 Case 02
中脳｜全体の生存率が隠す細胞種別の変化|Midbrain · cell loss masked by bulk viability
安全性研究者が、全体のATPが保たれていても特定の神経集団に変化が出る候補を識別する。|A safety scientist flags candidates that may affect a specific population despite stable bulk ATP.
項目/モデル設計案/判断との関係|Element/Model proposal/Decision link
入力/株、分化ロット、基準画像、初期細胞組成、候補、経過時間/初期の神経比率を考慮|Input/Line, batch, image, cell mix, candidate and elapsed time/Account for baseline composition
出力/細胞種別の残存割合、形態変化、ATP推移の予測分布/集団全体と部分の乖離を表示|Output/Distributions of cell fractions, morphology and ATP/Contrast selective and bulk changes
比較/未介入群、ATP単独の判定/画像が加える識別力|Baseline/Untreated and ATP-only decisions/Incremental value of imaging
検証/化合物系列と製造ロットを保留。見逃し率と誤警報率を比較/追加画像評価の優先順位|Test/Hold out chemical families and batches. Compare misses and false alarms/Prioritise image review
提案 02　マーカー低下と細胞消失の区別には独立した観測が必要。|Proposal 02. Marker loss and cell loss require independent discrimination.

5.4 Case 03
腎臓｜ロット差を越えて応答を予測できるか|Kidney · can predictions transfer across batches?
評価系の責任者が、近位尿細管の構成差に左右される候補と、複数ロットで同じ方向の反応を示す候補を分ける。|An assay lead distinguishes composition-dependent responses from consistent changes across batches.
項目/モデル設計案/判断との関係|Element/Model proposal/Decision link
入力/由来株、成熟度、開始時の組成と形態、候補、観測時点/開始時点の尿細管量を区別|Input/Line, maturity, initial composition and morphology, candidate, time/Account for baseline tubule content
出力/近位尿細管マーカー体積の対照比、ロット間分布、順位の逆転確率/順位の安定性を表示|Output/Relative marker volume, batch distribution, probability of rank reversal/Assess ranking stability
比較/同一バッチ内対照、全ロット平均の予測/初期状態を考慮する価値|Baseline/Within-batch control and pooled mean/Value of baseline state
検証/未使用の製造回で予測誤差と区間被覆率を確認/予測区間が広ければ判断を保留|Test/Measure error and interval coverage in held-out batches/Defer uncertain rankings
提案 03　マーカー体積は組織内の指標であり、ヒト腎機能の予測値とは異なる。|Proposal 03. Marker volume is a tissue endpoint, distinct from human kidney function.

5.5 Validation
仮想実験に移せる判断を、実測との比較で広げる|Expand virtual experiments through prospective checks
4工程の自動化で比較可能な履歴を蓄積し、予測が通用する範囲を判断ごとに確かめる。|Automate four stages to collect comparable histories. Establish where predictions support each decision.
段階/到達点/次に進む根拠|Stage/Milestone/Evidence to advance
01　自動化/株から観測までの履歴がつながる/欠測率、追跡率、ロット間再現性|01 Automation/Traceable histories/Missingness, traceability and repeatability
02　予測/未使用の株・ロット・候補で応答を予測/平均値や単一指標を上回る精度|02 Prediction/Forecast held-out lines, batches and compounds/Improvement over simple baselines
03　仮想比較/候補ごとの順位と不確実性を提示/事前に予測を固定し、後日の実測と比較|03 Simulation/Rank candidates with uncertainty/Lock forecasts before observations
04　実験の代替/検証済みの範囲で実測を減らす/見逃し、判断の一致率、削減した費用と時間|04 Substitution/Reduce measurements within validated scope/Misses, decision agreement, cost and time saved
最終構想は井上。段階と評価指標は設計案。許容誤差、適用対象、代替できる実験の割合は未決。|Vision by Inoue. Milestones and metrics are proposals. Tolerances, scope and substitution rates remain open.
`
