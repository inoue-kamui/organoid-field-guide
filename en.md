# From iPSC Editing to Organoid Observation

[日本語](ja.md) · [English](en.md)


<h2>Edit</h2>

<h3>1-1. What can CRISPR-Cas9 do?</h3>

<p><b>〔Evidence〕</b>  CRISPR-Cas9 cuts DNA at a selected genomic site. Repair can produce two kinds of changes.</p>

<p>• <strong>Knockout (KO)</strong> — loss of gene function.</p>

<p>• <strong>Knock-in (KI)</strong> — insertion of a defined sequence such as a patient variant or a fluorescent reporter.</p>

<p>EditCo Bio reports over 95% knockout editing efficiency in iPS cells. <strong>This is a company claim without independent validation</strong> (checked 11 December 2026).</p>

<p><b>〔Concept〕</b>  For inherited conditions with a known causal variant, the aim is to reproduce the relevant cellular phenotype in an otherwise matched genetic background. This can avoid patient recruitment and provide an isogenic control for assessing the contribution of the variant.</p>

<h3>1-2. The central idea — bank edited lines instead of repeating edits</h3>

<p><b>〔Concept〕</b>  <strong>The central claim is that recurring orders can draw on a bank.</strong></p>

<p>Many inherited diseases have known causal genes. Repeating an edit for each order would duplicate work. A bank of pre-edited iPS cell lines and stored intermediate tissues could move much of the waiting time ahead of an order.</p>

<p>Combinations of variants, patient-specific changes and customer-defined genotypes would still require custom work. This leads to two tiers.</p>

<table><thead><tr><th>Supply model</th><th>Scope</th><th>Product</th><th>What determines lead time</th></tr>
</thead><tbody><tr><td><strong>1. Inventory</strong></td><td>Recurring requests for monogenic diseases with known causes</td><td>Banked edited iPS lines and partially differentiated organoids</td><td>Recovery and final differentiation</td></tr>
<tr><td><strong>2. On demand</strong></td><td>Combinations, custom genotypes and patient variants</td><td>Custom editing and differentiation</td><td>Editing, clone establishment and differentiation</td></tr>
</tbody></table>

<p><b>〔Evidence〕</b>  Two findings bear on the feasibility of this model.</p>

<p>• <strong>Support for inventory.</strong> Adult stem cell organoids can be propagated for years. The Korean MFDS and Sungkyunkwan University launched the Organoid Standards Initiative in 2023. Published intestinal criteria cover post-thaw viability, epithelial content, karyotype, STR identity and swelling (Son et al., Front Cell Dev Biol 2024, 12:1383893).</p>

<p>• <strong>Obstacles.</strong> A 2021 SLAS Discovery review identified cryopreservation as a gap in automation. A technical repeat for an iPSC-derived model may take one to nine months (Stem Cell Reports 2023).</p>

<p>• <b>〔Proposal〕</b>  Intermediate inventory could leave only the remaining differentiation time on the delivery schedule. The appropriate stage depends on the organ.</p>

<h3>1-3. How much of editing can be automated?</h3>

<p><b>〔Evidence〕</b>  Equipment and contract services cover design through genotype confirmation. Differentiation and later stages remain limiting. Claude’s maturity ratings are specific to this review.</p>

<p>L5 = routine · L4 = demonstrated · L3 = partial automation · L2 = research · L1 = manual</p>

<table><thead><tr><th>Stage</th><th>Scope</th><th>Rating</th><th>Reported evidence</th><th>Remaining gap</th></tr>
</thead><tbody><tr><td>Guide RNA design</td><td>Computational prediction</td><td>L5</td><td>Software predicts activity and repair outcomes.</td><td>Performance varies by cell type. Sequence outcomes still need confirmation.</td></tr>
<tr><td>Delivery</td><td>Cellular uptake</td><td>L4–L5</td><td>Plate-based equipment is available.</td><td>No independent efficiency figure in the review.</td></tr>
<tr><td>Clone isolation</td><td>Single-cell origin</td><td>L4</td><td>Yamaha CELL HANDLER. The report cites approximately 60.1% cloning efficiency, 1,372 clones from 2,255 wells across 36 plates, 96.3% confirmed single-cell origin and over 1,000 genotyped clones (Takahashi et al., Stem Cell Res Ther 16:295, 2025). CELL HANDLER 2 launched in March 2025.</td><td>Expansion took 2–4 weeks. Other preparation, storage and analysis tasks remained manual.</td></tr>
<tr><td>Genotyping</td><td>Sequence assessment</td><td>L4–L5</td><td>Sequencing and quantitative genetic assays are available.</td><td>Routine checks can miss abnormalities.</td></tr>
<tr><td>Expansion</td><td>Maintenance</td><td>L4–L5</td><td>NIH NCATS reported 90 lines, 280 assay plates and growth from 5.25 million to 9.07 billion cells in 12 days (Stem Cell Reports 16:3076, 2021). AbbVie reported 20 lines over 18 days, 72 patient lines in under six months and stable karyotypes beyond 50 passages (Stem Cells Transl Med 2026).</td><td><b>〔Proposal〕</b>  Edited clones may grow at different rates. These reports cannot establish a common schedule.</td></tr>
<tr><td>Organoid formation</td><td>3D structure and matrix</td><td>L3</td><td>Bozal et al. reported 384-well automation (SLAS Discovery 2024). Xu et al. screened 2,802 compounds on 129 plates with Z′ above 0.7 throughout (Life Medicine 2025).</td><td>Much of this evidence concerns patient-derived tumours that bypass differentiation. Transfer to iPSC models is unproven.</td></tr>
</tbody></table>

<p><b>〔Evidence〕</b>  <strong>Routine quality checks can miss abnormalities.</strong></p>

<p>• A study of 13 edited human pluripotent lines found large deletions of 91.2 and 136 kb in two lines at sites missed by prediction tools (Nature Communications 2023). This small sample cannot establish a universal rate.</p>

<p>• A seemingly homozygous clone can be hemizygous because an entire allele is lost. Targeted PCR and sequencing alone may miss the distinction (2022).</p>

<p><b>〔Evidence〕</b>  Heterozygotes occurred less often than a random model predicted for all three genes studied by Takahashi et al. (2025). Only one iPS line and three genes were examined. This matters for disease models requiring a single affected allele.</p>

<p><b>〔Proposal〕</b>  Differentiation can differ even between identically edited clones. The proposed cost unit includes <strong>two or three independent clones and a parental control per gene</strong>, increasing the potential value of automation.</p>

<h3>1-4. Where a single gene is insufficient</h3>

<p><b>〔Proposal〕</b>  Grouping diseases by their underlying mechanism gives six categories with different limits.</p>

<table><thead><tr><th>Disease class</th><th>Examples</th><th>Can editing alone suffice?</th><th>Reason</th><th>Alternative or boundary</th></tr>
</thead><tbody><tr><td>1. Monogenic, cell-autonomous</td><td>Cystic fibrosis, enzyme deficiencies, polycystic kidney disease</td><td>Strongest fit</td><td>One variant may account for the relevant cellular phenotype.</td><td>Patient iPS lines or isogenic comparisons.</td></tr>
<tr><td>2. Epigenetic</td><td>Angelman, Prader–Willi, fragile X</td><td>Generally no</td><td>Reprogramming can disturb imprinting. One of five controls lost maternal PWS-IC methylation and all showed abnormal MKRN3 hypermethylation (Pólvora-Brandão 2018). FMR1 methylation can persist in fragile X (Urbach 2010). Behaviour varies by locus.</td><td>Patient tissue preserves a different history. Epigenetic editing lacks standardisation.</td></tr>
<tr><td>3. Inflammation and fibrosis</td><td>IBD, MASH, liver or lung fibrosis</td><td>Insufficient alone</td><td>Epithelial organoids lack the full immune and stromal context.</td><td>Multicellular models address interactions.</td></tr>
<tr><td>4. Ageing</td><td>Sporadic Alzheimer’s, Parkinson’s, cirrhosis</td><td>No</td><td>Reprogramming erases aspects of ageing.</td><td>Surrogates represent selected features. Familial forms pose different questions.</td></tr>
<tr><td>5. Multifactorial</td><td>Type 2 diabetes, psychiatric disorders</td><td>Partially</td><td>Many genes contribute. One change may produce no phenotype.</td><td>Mosaic models can help rank contributions.</td></tr>
<tr><td>6. Systemic</td><td>Portal hypertension, cardiorenal interactions</td><td>No</td><td>Circulation and multiple organs are involved.</td><td><b>〔Proposal〕</b>  Exclude systemic claims from the scope.</td></tr>
</tbody></table>

<h3>1-5. What editing and organoids can and cannot do</h3>

<table><thead><tr><th>Reported capabilities</th><th>Reported limitations</th></tr>
</thead><tbody><tr><td>Model cells with known disease variants without waiting for a patient.</td><td>Reprogramming can erase epigenetic features.</td></tr>
<tr><td>Provide matched isogenic controls.</td><td>Reproducing ageing itself.</td></tr>
<tr><td>Repeated production with the same genotype.</td><td>Capturing immune effects such as idiosyncratic drug-induced liver injury in isolation.</td></tr>
<tr><td>Reporter lines can reduce measurement costs.</td><td>Adult maturity remains difficult. Many iPSC models resemble fetal stages.</td></tr>
<tr><td>Automated clone isolation at roughly 60% efficiency.</td><td>Perfused vascularisation remained unresolved in the cited review.</td></tr>
<tr><td>High reported editing efficiency.</td><td>Reliable heterozygosity and loss of essential genes.</td></tr>
<tr><td>Genotyping at a scale of 1,000 lines.</td><td>No industry-wide release specification identified.</td></tr>
</tbody></table>

<p><b>〔Proposal〕</b>  <strong>The most consequential commercial gap is a release specification.</strong> Defining measurable acceptance criteria could enable automation and provide a competitive advantage.</p>

<h3>1-6. Six roles for editing in drug discovery</h3>

<p><b>〔Proposal〕</b>  Editing can support disease modelling, measurement, target validation and comparisons across genetic backgrounds.</p>

<table><thead><tr><th>No.</th><th>Role</th><th>Genetic feature</th><th>Decision supported</th><th>Example and limits</th></tr>
</thead><tbody><tr><td>1</td><td>Build the disease</td><td>Causal loss or patient variant</td><td>Screen for functional rescue.</td><td>Swelling responses informed treatment for two patients with very rare cystic fibrosis variants. Both showed clinical responses (Clevers lab, J Vis Exp 2017).</td></tr>
<tr><td>2</td><td>Build the readout</td><td>Fluorescent or luminescent reporters of expression, calcium, caspase activity or transport</td><td>Fast, inexpensive, potentially non-destructive measurements. <b>〔Proposal〕</b>  A particularly strong fit.</td><td>Reporter screening was reported by Han et al. (Nature 2021). Bile acid transport plus viability yielded 88.7% sensitivity and 88.9% specificity (Shinozawa et al., Gastroenterology 2020).</td></tr>
<tr><td>3</td><td>Validate the target</td><td>Genetic loss compared with pharmacological inhibition</td><td>Assess whether the phenotype supports on-target activity.</td><td><b>〔Proposal〕</b>  No large public organoid example identified. Unmet need and weak demand are both possible.</td></tr>
<tr><td>4</td><td>Build the background</td><td>Metabolic enzymes, transporters and HLA variants</td><td>Compare toxicity susceptibility in vitro.</td><td><b>〔Proposal〕</b>  Large public examples remain unclear. Toxicology is an established budget category.</td></tr>
<tr><td>5</td><td>Build the receptor</td><td>Receptor and transporter status</td><td>Rank cellular uptake of delivery candidates.</td><td>GalNAc-siRNA uptake depends on ASGR1. Primary human hepatocyte spheroids showed agreement with mice. HepG2 missed potency differences (Scholten et al., Clin Transl Sci 2026).</td></tr>
<tr><td>6</td><td>Make it switchable</td><td>Conditional loss of function</td><td>Distinguish early and late roles of essential genes.</td><td>Conventional loss may prevent establishment. Conditional knockout has been offered as a separate service.</td></tr>
</tbody></table>

<h2>Differentiate</h2>

<h3>2-1. Which stages are shared across diseases?</h3>

<p><b>〔Proposal〕</b>  In developmental order, the process separates into common stages and organ-specific branches.</p>

<table><thead><tr><th>Stage</th><th>Process</th><th>Potential for standardisation</th></tr>
</thead><tbody><tr><td>0</td><td>iPSC maintenance and expansion</td><td>Shared. Parallel handling of 90 lines has been reported.</td></tr>
<tr><td>1</td><td>Germ layer induction</td><td>Largely shared across three or four main lineages.</td></tr>
<tr><td>2</td><td>Axial patterning</td><td>Regional identity along two axes marks a major branch point.</td></tr>
<tr><td>3</td><td>Organ-specific differentiation</td><td>Maturation requirements differ by organ. This stage limits throughput.</td></tr>
<tr><td>4</td><td>3D formation and ECM</td><td>Shared handling challenges with material dependencies.</td></tr>
<tr><td>5</td><td>Quality control</td><td>No common cross-organ release standard identified.</td></tr>
</tbody></table>

<p><b>〔Concept〕</b>  Multiple diseases of an organ could share its differentiation process.</p>

<p><b>〔Evidence〕</b>  The earlier disease-model review identified three common points of variation — cell source, representation of the disease and readout.</p>

<p><b>〔Evidence〕</b>  Two qualifications matter.</p>

<p>• A gene essential to pluripotency or differentiation can prevent organoid formation. Failure may emerge only after the expense of isolation and expansion.</p>

<p>• Clones from a single reprogramming event can differentiate differently (Stem Cell Reports 2023). Donor dependence in hepatic differentiation was reported in PNAS in 2012.</p>

<p><b>〔Proposal〕</b>  A disease category need not dictate a new process, but a particular gene can prevent differentiation. Order acceptance criteria should account for that risk.</p>

<h3>2-2. Time and difficulty by organ</h3>

<p><b>〔Evidence〕</b>  Durations come from commercial kits, the STEMCELL Technologies catalogue checked on 11 December 2026 and individual publications. Difficulty is the source authors’ assessment.</p>

<table><thead><tr><th>Organ</th><th>Reported duration</th><th>Automation evidence</th><th>Difficulty</th><th>Notes</th></tr>
</thead><tbody><tr><td>Midbrain</td><td>42–49 days, also supplied at 90–97 days</td><td>AMO automated production, maintenance, fixation, staining and clearing, without Matrigel.</td><td>Low–medium</td><td>Extensive automation evidence.</td></tr>
<tr><td>Forebrain and cortex</td><td>40–43 days</td><td>ORCA handled over 40,000 simultaneously without manual work.</td><td>Medium</td><td>Authors reported substantially greater heterogeneity than midbrain.</td></tr>
<tr><td>Kidney</td><td>About 21 days</td><td>Full automation reported by Czerniecki et al., Cell Stem Cell 2018.</td><td>Low–medium</td><td>Proportions of at least 16 cell types vary by batch.</td></tr>
<tr><td>Intestine</td><td>Within 30 days</td><td>Clone isolation demonstrated for adult-derived cultures.</td><td>Medium</td><td>Adult tissue can establish within a week. The benefit of iPS cells needs justification.</td></tr>
<tr><td>Liver</td><td>21 days for hepatocyte-like cells</td><td>2D automation reported. No automated organoid example identified.</td><td>Medium–high</td><td>Growth and CYP activity have competing requirements.</td></tr>
<tr><td>Airway and lung</td><td>At least 28 days</td><td>None identified.</td><td>High</td><td>—</td></tr>
<tr><td>Pancreas</td><td>No dedicated kit in the catalogue</td><td>Companies are exploring AI-guided differentiation.</td><td>High</td><td>Glucose-responsive insulin secretion is difficult.</td></tr>
<tr><td>Heart</td><td>Duration unspecified</td><td>2D cardiomyocyte automation, no equivalent cardiac organoid example identified.</td><td>High</td><td>Cardiomyocytes and cardiac organoids differ.</td></tr>
<tr><td>Retina</td><td>Over 200 days to mature</td><td>Semi-automated medium exchange.</td><td>Very high</td><td>A 2021 review questioned commercial scalability.</td></tr>
<tr><td>Spinal cord, vessels, choroid plexus</td><td>30–75, 5 and 30 days respectively</td><td>None identified.</td><td>Medium–high</td><td>Vessels can be considered a component.</td></tr>
</tbody></table>

<p><b>〔Proposal〕</b>  Four drivers stand out — duration, compositional variation, adult tissue alternatives and prior automation. Two hundred days for retina versus 21 for kidney implies nearly tenfold occupancy. Kidney and midbrain score well for feasibility. Commercial value remains a separate question.</p>

<h3>2-3. What else can improve quality?</h3>

<p><b>〔Evidence〕</b>  The review groups improvements into scaffolds, protocol discovery, assembly and validation.</p>

<table><thead><tr><th>Approach</th><th>What changes</th><th>Potential benefit</th><th>Current limitation</th></tr>
</thead><tbody><tr><td>Scaffold</td><td>Matrix composition, including defined hydrogels</td><td>Less batch variation and lower risk of introducing immunogenic material.</td><td>Matrigel handling and tissue adhesion complicate automation.</td></tr>
<tr><td>Morphogen screening</td><td>Developmental signal diversity</td><td>Access to previously elusive cell types.</td><td>A Stanford study of 14 modifiers reported human Purkinje cells, with limited maturation in vitro (Cell Stem Cell, Dec 2024).</td></tr>
<tr><td>Transcription factor programming</td><td>Cell identity</td><td>One vascular example shortened roughly three weeks to five days (Gong et al., Cell Stem Cell 2025).</td><td>Cell identity alone cannot establish 3D organisation. One company offered 11 types. A public library covers over 3,500 isoforms (Joung et al., Cell 2023).</td></tr>
<tr><td>Assembloids</td><td>Integrated tissues such as cortex and striatum or bone and marrow</td><td>Reusable components can represent cellular interactions.</td><td>Most reports are neural. The cited review identified perfused vascularisation as a gap.</td></tr>
<tr><td>Reference atlas validation</td><td>Single-cell identity against reference populations</td><td>A measurable claim about cell composition.</td><td>HEOCA spans 806,646 cells and nine organs. Intestinal matches were about 98% for adult, 91% for fetal and a median 23–84% for pluripotent sources depending on reference (Nat Genet 2025). HNOCA includes about 1.77 million cells and 26 protocols, revealing gaps in erythroid, immune and endothelial populations (Nature 2024).</td></tr>
<tr><td>Release specification</td><td>Explicit acceptance criteria</td><td>Automated decisions and certificates of analysis.</td><td>Intestinal OSI guidance is an exception to the wider lack of common specifications. <b>〔Proposal〕</b>  Early standards could confer an advantage.</td></tr>
</tbody></table>

<h2>Perturb</h2>

<h3>3-1. Four classes of intervention</h3>

<p><b>〔Proposal〕</b>  This classification focuses on interventions relevant to drug discovery.</p>

<table><thead><tr><th>Intervention</th><th>Examples</th><th>Drug discovery question</th><th>Reported scale</th></tr>
</thead><tbody><tr><td>1. Compounds</td><td>Approved drugs, targeted agents, cancer drugs and combinations</td><td>Hit discovery, toxicity and combinations</td><td>1,172 FDA-approved drugs in pancreatic cancer. A liver toxicity study covered 238 drugs at four concentrations. Another study reported 2,802 compounds on 129 plates with Z′ above 0.7 throughout (Life Medicine 2025).</td></tr>
<tr><td>2. Genetic perturbation</td><td>Loss of function, transcriptional repression or activation, mosaic populations</td><td>Target discovery and validation, genetic contributions to sensitivity</td><td>Genome-scale intestinal work (Cell Stem Cell 2020), patient-derived gastric models (Nat Commun 2025) and a 36-gene mosaic example.</td></tr>
<tr><td>3. Pathogens and biological factors</td><td>Infection models, cytokines, immune cells, CAR-T and bispecific antibodies</td><td>Anti-infective and immune therapies, inflammation</td><td>Examples include lung disease models (Nature 2021) and tumour fragments in immuno-oncology.</td></tr>
<tr><td>4. Physical and chemical environment</td><td>Oxygen, flow, mechanics, nutrition and stromal composition</td><td>Fibrosis, steatosis, zonation and maturity</td><td>Stromal composition influences fibrosis. Commercial platforms include perfused tissues.</td></tr>
</tbody></table>

<p><strong>Choice of controls determines the interpretation</strong></p>

<table><thead><tr><th>Comparator</th><th>When relevant</th><th>Why it matters</th></tr>
</thead><tbody><tr><td>Unedited isogenic clone</td><td>Genetic comparisons</td><td>Helps separate a variant effect from background differences.</td></tr>
<tr><td>Normal tissue from the same patient</td><td>Patient-derived tumour organoids</td><td>Paired normal and tumour biobanks have been reported (Cell 2015).</td></tr>
<tr><td>Ratio to peak clinical concentration (Cmax)</td><td>Toxicity</td><td>Relates activity in vitro to blood exposure. One intestinal assay classified IC15 divided by Cmax below 20 as positive.</td></tr>
<tr><td>Two or three independent clones</td><td>Knockout claims</td><td>Accounts for clone-to-clone variation.</td></tr>
<tr><td>Same-batch organoids</td><td>Screening</td><td>Controls for production differences.</td></tr>
</tbody></table>

<p>Developmental biology, lineage tracing and self-organisation also use these models. The present comparison focuses on drug discovery decisions.</p>

<h3>3-2. How realistic is on-demand compound synthesis?</h3>

<p><b>〔Evidence〕</b>  Chemify, founded by Lee Cronin in Glasgow, encodes synthesis procedures for robotic execution. Public evidence includes the following examples.</p>

<table><thead><tr><th>Reported evidence</th><th>Interpretation</th></tr>
</thead><tbody><tr><td>Programmed synthesis of diphenhydramine, rufinamide and sildenafil, with product, yield and purity assessment (Science 2019).</td><td>Demonstrates synthesis and isolation of known drugs. Discovery and clinical manufacturing are separate questions.</td></tr>
<tr><td>A 100-molecule database and over 50 procedures executed on seven machines, comparing yield and purity with expert results (Science 2022).</td><td>Only a subset was tested. The figures cannot establish success across arbitrary reactions.</td></tr>
<tr><td>Seven sensor types, tenfold scale-up of an exothermic reaction, endpoint and fault detection, and yield improvements over 25–50 repeats in selected reactions (Nat Commun 2024).</td><td>Results apply to selected reactions.</td></tr>
<tr><td>A synthesis and biology loop used fly studies, kinase inhibition and genetic evidence. A compound showed greater potency than regorafenib in a mouse colorectal cancer organoid growth assay (Commun Biol 9:874, 2026).</td><td>This was a mouse tumour model. Human response and survival were outside the comparison.</td></tr>
<tr><td>A company tuberculosis case reported over 250 compounds against the first target, with 5% reaching the potency goal. Around 100 compounds against a second target yielded a several-fold improvement in one series.</td><td>The 5% figure refers to a potency criterion, not synthesis or clinical success.</td></tr>
<tr><td>A roughly 2,000 m² automated synthesis facility opened in June 2025 at a cost of £12 million.</td><td>Public photographs were edited for confidentiality. Machine counts cannot be inferred.</td></tr>
</tbody></table>

<p><b>〔Proposal〕</b>  On-demand synthesis is credible for refining known series. The evidence does not establish delivery of arbitrary structures at a specified purity, quantity, lead time and price. Standard prices, contract minimums and lead times were unavailable.</p>

<p><b>〔Proposal〕</b>  Delivery matters as much as synthesis. Unpublished variables include order fulfilment, human time per request, cleaning, breakdown handling and total cost per successful delivery.</p>

<h3>3-3. Hard constraints across the process</h3>

<p><b>〔Evidence〕</b>  Publications repeatedly identify the following limitations.</p>

<table><thead><tr><th>Constraint</th><th>Observation</th><th>Why equipment alone is insufficient</th></tr>
</thead><tbody><tr><td>Matrix properties</td><td>Matrigel can gel during dispensing, varies by lot and comes from mouse tumours.</td><td>An underlying material constraint.</td></tr>
<tr><td>Size distribution</td><td>Organoids adhere, vary in size and can fuse.</td><td>Dispensing accuracy cannot remove biological heterogeneity.</td></tr>
<tr><td>Plate position</td><td>One report found central signals around 10% lower.</td><td>Randomisation only partly compensates.</td></tr>
<tr><td>Imaging time</td><td>About six hours for confocal imaging of one 96-well plate.</td><td>Image quality competes with throughput.</td></tr>
<tr><td>Differentiation</td><td>One iPSC technical repeat may take 1–9 months. Retinal maturation can exceed 200 days.</td><td>Inventory can shorten customer lead time but cannot eliminate biological time.</td></tr>
<tr><td>Compound supply</td><td>Purification, identity and quantity all matter. Fulfilment and labour remain unclear.</td><td>Synthesis automation alone does not assure supply.</td></tr>
<tr><td>Compound behaviour</td><td>Drugs may bind plate plastic or partition into other materials.</td><td>Material-dependent exposure.</td></tr>
<tr><td>Cross-talk</td><td>One microfluidic device showed about 10% leakage to an adjacent chamber during prolonged delivery.</td><td>A design constraint for delayed effects.</td></tr>
<tr><td>Contamination</td><td>A study lost wells to fungal contamination.</td><td>Long-term cultures carry continuing risk.</td></tr>
<tr><td>Missing release criteria</td><td>Acceptance measurements are undefined.</td><td>Automated acceptance requires explicit rules.</td></tr>
</tbody></table>

<h3>3-4. Frequently overlooked dimensions of perturbation</h3>

<p><b>〔Proposal〕</b>  Five distinctions can change drug discovery decisions.</p>

<p>1. <strong>Combinations and sequence.</strong> Concurrent and sequential exposure may produce different responses. Combination therapies matter in actual care.</p>

<p>2. <strong>Time course.</strong> A single exposure may miss chronic toxicity, recovery and loss of response.</p>

<p>3. <strong>Acquired resistance.</strong> Changes in surviving populations matter especially in oncology.</p>

<p>4. <strong>Metabolites and prodrugs.</strong> A product of metabolism can account for benefit or harm.</p>

<p>5. <strong>Modality.</strong> Small molecules, antibodies, nucleic acids, cell therapies and viral vectors differ in how they reach the target. Delivery may limit the response.</p>

<h2>Observe</h2>

<h3>4-1. Twelve layers of readout</h3>

<p><b>〔Proposal〕</b>  The comparison covers sample destruction, automation, approximate cost and suitability for screening. R3b and R3c are subdivisions of imaging.</p>

<p><strong>Z′ factor.</strong> <b>〔Evidence〕</b>  This measures the separation of positive and negative controls relative to variation. The source uses 0.5 or higher as its practical benchmark and treats 0.4 or lower as inadequate for screening.</p>

<table><thead><tr><th>Layer</th><th>Readout</th><th>Measured signal</th><th>Destructive</th><th>Automation</th><th>Cost estimate</th><th>Screening evidence</th></tr>
</thead><tbody><tr><td>R1</td><td>Viability (ATP)</td><td>Proxy for viable cell mass</td><td>Yes</td><td>◎</td><td>Among lowest</td><td>Z′ = 0.78</td></tr>
<tr><td>R2</td><td>Morphology and swelling</td><td>Count, area, volume, cysts and swelling rate</td><td>No</td><td>◎</td><td>Lowest, reagent-free</td><td>Brightfield Z′ = 0.69–0.80</td></tr>
<tr><td>R3</td><td>High-content imaging</td><td>Cell counts and location, nuclear shape, DNA damage</td><td>Yes</td><td>△</td><td>Medium</td><td>Variable Z′ across sibling clones — 0.596, 0.034 and 0.285</td></tr>
<tr><td>R3b</td><td>Label-free AI</td><td>Viability and response patterns from unstained images</td><td>No</td><td>◎</td><td>Lowest</td><td>Under validation</td></tr>
<tr><td>R3c</td><td>3D Cell Painting</td><td>Hundreds to thousands of morphological features per cell</td><td>Yes</td><td>○</td><td>Medium–high</td><td>Under validation</td></tr>
<tr><td>R4</td><td>Reporters</td><td>Light signals reflecting expression, transport or viability</td><td>Design-dependent</td><td>◎</td><td>Low–medium</td><td>Library scale</td></tr>
<tr><td>R5</td><td>Secretions and metabolism</td><td>Albumin, cytokines, drug levels and injury markers</td><td>No</td><td>○</td><td>Medium</td><td>Commercial use</td></tr>
<tr><td>R6</td><td>Barrier and transport</td><td>Transepithelial resistance and drug passage</td><td>No</td><td>○</td><td>Medium</td><td>Commercial use</td></tr>
<tr><td>R7</td><td>Electrical and mechanical activity</td><td>Firing, beating, action potential duration and ciliary movement</td><td>No</td><td>△</td><td>Medium–high</td><td>Cardiac regulatory applications</td></tr>
<tr><td>R8</td><td>Omics</td><td>Transcriptome, single cells, proteins and epigenome</td><td>Yes</td><td>×–△</td><td>High, roughly ¥50,000–150,000 per sample</td><td>Unsuitable at screening scale in this assessment</td></tr>
<tr><td>R9</td><td>Spatial profiling</td><td>Measurements retaining tissue location</td><td>Yes</td><td>×</td><td>Highest</td><td>Limited at scale</td></tr>
<tr><td>R10</td><td>Live imaging and lineage</td><td>Longitudinal tracking and family trees</td><td>No, phototoxicity risk</td><td>×</td><td>High labour</td><td>Limited at scale</td></tr>
<tr><td>R11</td><td>Sequence counting</td><td>Relative population abundance</td><td>Yes</td><td>◎</td><td>Lowest per condition</td><td>Suited to large comparisons</td></tr>
<tr><td>R12</td><td>Flow and physical variables</td><td>Flow, pressure, oxygen tension</td><td>—</td><td>—</td><td>—</td><td>Often treated as exposure settings</td></tr>
</tbody></table>

<p><strong>Implications of the comparison</strong></p>

<p><b>〔Proposal〕</b>  Morphology, reporters and secretions can combine non-destructive measurement, low cost and automation. Imaging adds detail but takes time and may vary. Omics and spatial analysis are better suited to selected samples. Sequence counts support pooled comparisons.</p>

<p><strong>Reported examples</strong></p>

<p>• <strong>Swelling.</strong> In cystic fibrosis intestinal organoids, swelling was measured as area under the curve. Twelve patient samples yielded around 1,200 data points a week. This is among the few examples informing actual treatment decisions.</p>

<p>• <strong>Reporter and ATP.</strong> Adding fluorescent bile acid transport yielded 88.7% sensitivity and 88.9% specificity across 238 compounds. The authors explicitly excluded immune-mediated liver injury.</p>

<p>• <strong>High-content imaging.</strong> A kidney screen used proximal tubule marker volume. A cisplatin example showed a 41% decline. Irinotecan caused greater injury and imatinib showed protection. A 96-well plate took about six hours to image.</p>

<p>• <strong>Selective loss.</strong> Imaging detected selective loss of dopaminergic neurons in midbrain organoids that bulk ATP missed.</p>

<p>• <strong>Secretions.</strong> One provider shifted its primary endpoint from imaging to cytokines after 2025. Another offered panels of 50–100 cytokines. Metabolic stability and CYP induction also fall within this layer.</p>

<p>• <strong>Barrier.</strong> A commercial intestinal monolayer assay measures TEER, cell count and proliferation. It classifies an IC15 to Cmax ratio below 20 as positive.</p>

<p>• <strong>Patient stratification.</strong> A metastatic gastrointestinal cancer study reported 100% sensitivity, 93% specificity, 88% positive predictive value and 100% negative predictive value (2018). Another reported 80% accuracy for irinotecan and 83.3% for 5-FU plus irinotecan, with no correlation for 5-FU plus oxaliplatin (2019). The source identified few quantitative comparisons and no FDA-approved organoid drug sensitivity test.</p>

<h3>4-2. Three-dimensional methods highlighted in 2025–2026</h3>

<p><b>〔Evidence〕</b>  Single-cell resolution in intact 3D samples has opened up comparisons that tissue averages obscure.</p>

<table><thead><tr><th>Method</th><th>Report</th><th>Capability</th><th>Use</th><th>Limit</th></tr>
</thead><tbody><tr><td>3D Cell Painting</td><td>Nature Communications, reported 21 October 2026. Uppsala and AstraZeneca.</td><td>Single-cell features across 52 anticancer agents distinguished 5-FU from olaparib in 3D. The difference disappeared in spheroid averages and was nearly invisible in 2D.</td><td>Mechanism comparisons and machine learning features.</td><td>Two cancer cell lines. Patient organoids remain to be evaluated.</td></tr>
<tr><td>HCS-3DX</td><td>Nature Communications 2025, doi:10.1038/s41467-025-63955-5</td><td>AI segmentation at single-cell resolution in 3D, with up to 100 patient samples in parallel.</td><td>Image-based analysis of paediatric brain tumour models.</td><td>Clinical sample validation ongoing.</td></tr>
<tr><td>Label-free time series and AI</td><td>OrBITS, Cell Oncol 2022, and longitudinal brightfield work at NeurIPS 2026</td><td>Brightfield Z′ of 0.69–0.80. Distinguishes growth arrest from death.</td><td>Low-cost, non-destructive screening.</td><td>Viability dye correction was still required.</td></tr>
<tr><td>3D electrode arrays</td><td>Advanced Science 12(39):e04913, 12 September 2025</td><td>Ten brain organoids recorded concurrently. SCN2A models exceeded 100 Hz versus 1–3 Hz in controls. Carbamazepine suppressed seizure-like signals while clobazam did not.</td><td>Neural function and seizure risk.</td><td>Cross-talk during prolonged delivery.</td></tr>
<tr><td>Contraction, calcium and membrane voltage</td><td>Commercial platforms, 2024–2025</td><td>Simultaneous 96-well recordings, with fluorescence up to 1,536 wells.</td><td>Cardiac QT and arrhythmia risk.</td><td>3D optical and electrode constraints.</td></tr>
<tr><td>Light-sheet lineage tracking</td><td>Nature Communications 13:4864, 2022 and subsequent work</td><td>About four days at ten-minute resolution, reconstructing up to five generations and linking to later staining.</td><td>Understanding developmental trajectories.</td><td>Depth limit of 200 µm and manual corrections lasting minutes to two hours per dataset.</td></tr>
</tbody></table>

<p><b>〔Proposal〕</b>  The source suggests three levels of measurement. Low-cost label-free imaging covers the broadest set. Cell Painting and image AI add mechanistic information, with dedicated functional instruments for brain and heart. Omics and spatial profiling cover a small selected subset.</p>

<h2>What the four stages can and cannot do</h2>

<table><thead><tr><th>Stage</th><th>Capabilities</th><th>Limitations</th></tr>
</thead><tbody><tr><td>Editing</td><td>Known variants, matched controls, reporters, automated isolation around 60% and genotyping at a scale of 1,000 lines.</td><td>Epigenetic disorders, ageing, heterozygosity, essential genes and missing release criteria. Two of 13 lines in one study had large deletions.</td></tr>
<tr><td>Differentiation</td><td>Published organ methods, kidney and intestinal examples of 21 and up to 30 days, expanded cell type coverage and quantitative atlas comparisons.</td><td>Composition, fetal-like maturity, perfused vasculature and the scalability of 200-day retinal maturation.</td></tr>
<tr><td>Perturbation</td><td>Four classes, a 2,802-compound study with Z′ above 0.7 and synthesis linked to biological evaluation in known chemical series.</td><td>Immune context, whole-body pharmacokinetics and on-demand delivery of arbitrary compounds to specification.</td></tr>
<tr><td>Observation</td><td>Morphology, reporters and secretions support repeated measurements. Imaging distinguishes cell types in 3D. A swelling readout informed treatment.</td><td>Omics and spatial methods can cost two to three orders of magnitude more. The source identified no FDA-approved organoid drug sensitivity test.</td></tr>
</tbody></table>

<p><b>〔Proposal〕</b>  <strong>The common feature of successful examples is a fast, inexpensive, quantitative readout of a function central to the disease.</strong> A pancreatic cancer screen of 1,172 drugs found no treatment superior to standard care. A single swelling endpoint in cystic fibrosis changed prescribing decisions.</p>

<h2>Glossary</h2>

<table><thead><tr><th>Term</th><th>Definition</th></tr>
</thead><tbody><tr><td>iPS cell</td><td>A reprogrammed cell that can develop into many cell types.</td></tr>
<tr><td>Organoid</td><td>A 3D culture that reproduces selected properties of an organ.</td></tr>
<tr><td>Assembloid</td><td>A model combining distinct tissue components.</td></tr>
<tr><td>CRISPR-Cas9</td><td>A tool for cutting DNA at a selected site.</td></tr>
<tr><td>gRNA (guide RNA)</td><td>RNA that specifies a target for Cas9.</td></tr>
<tr><td>RNP electroporation</td><td>Electrical delivery of a protein–RNA complex.</td></tr>
<tr><td>Knockout (KO) / Knock-in (KI)</td><td>Loss of gene function or insertion of a defined sequence.</td></tr>
<tr><td>Isogenic control</td><td>A comparison line sharing the same genetic background.</td></tr>
<tr><td>Clonal line</td><td>A cell population descended from one cell.</td></tr>
<tr><td>Mosaic organoid</td><td>An organoid containing genetically different cell populations.</td></tr>
<tr><td>Zygosity (homo / hetero / hemizygous)</td><td>Whether gene copies match, differ or occur as a single copy.</td></tr>
<tr><td>Off-target</td><td>An unintended effect at another site.</td></tr>
<tr><td>Karyotyping</td><td>Examining chromosome number and structure.</td></tr>
<tr><td>Conditional knockout</td><td>Loss of gene function under specified conditions.</td></tr>
<tr><td>Epigenome / imprinting</td><td>Regulatory marks on the genome and parent-of-origin effects.</td></tr>
<tr><td>Reprogramming</td><td>Returning a specialised cell to a more flexible state.</td></tr>
<tr><td>Differentiation</td><td>Acquisition of a specialised cell identity.</td></tr>
<tr><td>Germ layer</td><td>An early developmental layer that gives rise to tissues.</td></tr>
<tr><td>Morphogen</td><td>A signal that influences cell identity according to position or concentration.</td></tr>
<tr><td>Transcription factor (TF)</td><td>A protein regulating gene expression.</td></tr>
<tr><td>ECM / Matrigel</td><td>The supporting material around cells and one commercial matrix.</td></tr>
<tr><td>Reference atlas (HEOCA / HNOCA)</td><td>A map of tissue cell types used for comparison.</td></tr>
<tr><td>On-target rate</td><td>The proportion meeting the intended target criterion.</td></tr>
<tr><td>Release specification</td><td>Criteria a batch must meet before release.</td></tr>
<tr><td>Perturbation</td><td>A deliberate change to a system.</td></tr>
<tr><td>Readout</td><td>A measured response.</td></tr>
<tr><td>Destructive assay</td><td>A measurement that consumes or disrupts the sample.</td></tr>
<tr><td>ATP assay</td><td>A measure of cellular energy used to estimate viability.</td></tr>
<tr><td>Z′ (Z-prime) factor</td><td>Separation of control groups relative to their spread.</td></tr>
<tr><td>IC50 / IC15</td><td>Concentrations associated with 50% or 15% inhibition.</td></tr>
<tr><td>AUC</td><td>Area under a curve, summarising a response across an interval.</td></tr>
<tr><td>Cmax</td><td>Peak measured drug concentration.</td></tr>
<tr><td>High-content imaging</td><td>Imaging that quantifies many features at once.</td></tr>
<tr><td>Label-free</td><td>Measurement without added labels.</td></tr>
<tr><td>Cell Painting</td><td>Mapping cellular features using multiple stains.</td></tr>
<tr><td>Tissue clearing</td><td>Making tissue more transparent for imaging.</td></tr>
<tr><td>Reporter / luciferase</td><td>A detectable signal and a light-producing enzyme used to report activity.</td></tr>
<tr><td>Forskolin-induced swelling</td><td>A swelling response reflecting fluid transport.</td></tr>
<tr><td>TEER</td><td>Electrical resistance across a cell layer.</td></tr>
<tr><td>Transwell</td><td>A permeable insert separating compartments.</td></tr>
<tr><td>Multi-electrode array (MEA)</td><td>Multiple electrodes recording electrical activity.</td></tr>
<tr><td>APD (action potential duration)</td><td>The length of an electrical impulse.</td></tr>
<tr><td>scRNA-seq</td><td>Measuring RNA in individual cells.</td></tr>
<tr><td>ATAC-seq</td><td>Mapping accessible regions of DNA.</td></tr>
<tr><td>Spatial transcriptomics</td><td>Mapping gene expression while retaining location.</td></tr>
<tr><td>Barcode / pooled screen</td><td>Identifiers that distinguish members of a mixed population.</td></tr>
<tr><td>sgRNA counting</td><td>Using guide sequence abundance to estimate representation.</td></tr>
<tr><td>PDO (patient-derived organoid)</td><td>A tissue model derived from a patient sample.</td></tr>
<tr><td>PHH</td><td>Primary human hepatocytes, cells isolated from human liver.</td></tr>
<tr><td>CYP (cytochrome P450)</td><td>Enzymes involved in the metabolism of many compounds.</td></tr>
<tr><td>ADME / DMPK</td><td>How the body absorbs, distributes, metabolises and eliminates drugs.</td></tr>
<tr><td>Metabolic stability</td><td>How readily a compound is broken down by metabolism.</td></tr>
<tr><td>GalNAc-siRNA / ASGR1</td><td>A sugar-linked RNA medicine and its uptake receptor.</td></tr>
<tr><td>AAV capsid / LNP</td><td>Two delivery vehicles, a viral protein shell and a lipid particle.</td></tr>
<tr><td>Retrosynthesis</td><td>Working backwards from a molecule to possible starting materials.</td></tr>
<tr><td>Sensitivity / specificity</td><td>Fractions of actual positives and negatives correctly classified.</td></tr>
<tr><td>PPV / NPV</td><td>Fractions of positive and negative predictions that are correct.</td></tr>
<tr><td>Edge effect</td><td>Systematic differences near the rim of a plate.</td></tr>
<tr><td>Liquid handler</td><td>An instrument that transfers liquids automatically.</td></tr>
<tr><td>96 / 384 / 1536-well plate</td><td>Plates with different numbers of separate sample wells.</td></tr>
<tr><td>Organoid Standards Initiative (OSI)</td><td>An initiative developing standards for organoid models.</td></tr>
</tbody></table>

