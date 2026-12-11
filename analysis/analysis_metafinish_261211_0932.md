# Remaining book metadata searches, 11 December 2026

The follow-up checked 2,837 missing fields across 2,423 works. It added 283 verified numbers to 268 works and changed 199 scores. Every field has an individual search receipt. 2,554 fields remain unknown.

| Field | Missing at start | Earlier December individual search | First individual search in December | Added | Still unknown | OpenRouter cost | Cost per addition |
|---|---:|---:|---:|---:|---:|---:|---:|
| Amazon rating counts | 627 | 610 | 17 | 146 | 481 | $0.051124 | $0.000350 |
| Print page totals | 96 | 0 | 96 | 53 | 43 | $0.117736 | $0.002221 |
| Reference-page counts | 2,114 | 122 | 1,992 | 84 | 2,030 | $2.444488 | $0.029101 |

The follow-up cost $2.613348 in 2,188 OpenRouter responses, including trials, unsuccessful searches and audits. That is $0.009234 per newly cataloged field. 24 additions had already been verified in the prior run and incurred no new audit fee. The downloaded catalogs and local checks had no direct API charge. Earlier search costs remain in the earlier report.

The two December passes together added 2,783 fields, comprising 2,064 rating counts, 344 print totals and 375 reference counts. The original proportional allocation requested 1,127 reference counts, leaving a shortfall of 752. The combined OpenRouter cost was $3.860000. [First pass and original allocation](analysis_metagaps_261210_2353.md)

The largest subset of the two passes that matches the original missing-field proportions under largest-remainder rounding contains 833 fields (397 ratings, 61 print totals and 375 reference counts).

## Evidence and coverage

Each coverage row identifies one work and one field. The first-search totals refer to individual OpenRouter searches across the two December collections. November searches and direct public-source lookups are outside those totals. Each receipt contains the original query, the response date and the number of cited pages. A source must identify the work, edition and number to support a catalog change. A completed search with inconclusive evidence leaves the field unknown. The report counts each accepted work and field once.

**Amazon ratings.** The US Books and Kindle Store downloads contain 4,448,181 and 1,591,371 product records, respectively. Matching the Kindle category separately recovered products that the earlier Books pass missed. Each count belongs to a single product and marketplace. The 2023 counts remain labeled as historical. The secondary KDPTop author cards use “reviews” for the number of ratings. We checked the provider’s definition against 33 archived Amazon rating widgets for 28 matching ASINs. The card and widget retrieval dates can differ. The cards carry moderate confidence and an unknown original observation date. [McAuley datasets](https://amazon-reviews-2023.github.io/) · [KDPTop field definitions](https://kdptop.com/docs/api)

With a known product identifier, direct UK lookups supplied 32 verified counts from 85 attempts at no lookup fee. Direct German lookups supplied one from 70. This yield applies to identified products. The separate paid UK trial below tested titles that still lacked a count.

**Print editions.** All 96 gaps received individual OpenRouter searches. A further 238 public search receipts and 178 library queries helped verify print editions. A multivolume total requires the complete nominated set. Publisher series lists, separate volume identifiers and the printed last page helped establish 12 complete sets. The unresolved cases include digital-only works, open-ended series, and records where the title, author or edition differs. The archive documents the reason for each work.

**Reference pages.** Three public catalogs each returned results or an explicit zero-result response for every one of the 2,114 gaps. Before audit and deduplication, their catalog records supplied 6 candidates from the German union catalog, 6 from Ontario and 7 from the University of California. Numbered contents linked by libraries supplied 18 further candidates. Of 2,076 new contents links, 1,548 yielded readable PDFs, 347 yielded no public PDF and 181 encountered rate limits or server errors. The Orbis Cascade pilot supplied two candidates from 325 titles. A scan of 599 Hungarian bibliography issues supplied one from 298,385 records. These public sources charged no API fees. [German union catalog](https://sru.kobv.de/gvi) · [Ontario union catalog](https://ocul-gue.primo.exlibrisgroup.com/view/sru/01OCUL_NETWORK) · [University of California catalog](https://na07.alma.exlibrisgroup.com/view/sru/01UCS_NETWORK)

**Print evidence by volume.** The publisher lists the numbered contents for the second volume of Richard J. Evans’s trilogy. Library records give the corresponding headings for volumes one and three. The three paperback ISBNs match the catalog set, giving 123 + 188 + 109 = 420 reference pages. For other sets, a mixture of printings still establishes a labeled estimate. The edition identifiers and page ranges are preserved for every volume, including separate chapter-end notes when the numbering restarts. [Publisher’s volume-two contents](https://www.penguinrandomhouseretail.com/book/?isbn=9780143037903)

For *The Secret History of the Mongols*, the source reader named the 2015 electronic version of Igor de Rachewiltz’s translation. Its six-page bibliography belongs to a shortened scholarly apparatus. Brill gives 1,362 numbered pages for the complete two-volume print edition. The catalog labels the resulting ratio as a low-confidence estimate. [2015 edition, printed page 260](https://sourcebooks.web.fordham.edu/basis/The%20Secret%20History%20of%20the%20Mongols_%20A%20Mongolian%20Epic%20Chronicle%20of.pdf#page=285) · [Brill print edition](https://brill.com/display/title/17747?language=en)

**Searches with no usable addition.** Fetching 3,378 original MARC records by byte range for 783 titles produced 3,005 identity matches and no new bounded reference sections. A National Library of Medicine scan read 1,239,872 records across four files, also without a new count. An additional Bowker search checked 1,047 ISBNs. The apparent hit for Donald Keene’s *Modern Japanese Diaries* describes Joe Austin’s *Taking the Train*. Columbia University Press gives Keene’s paperback ISBN as 9780231114431. The incorrect ISBN differs by one digit before the check digit. [National Library of Medicine catalog files](https://www.nlm.nih.gov/databases/download/catalog.html) · [Modern Japanese Diaries](https://cup.columbia.edu/book/modern-japanese-diaries/9780231114431/) · [Taking the Train](https://cup.columbia.edu/book/taking-the-train/9780231533881/)

State Library Victoria returned a valid response for 2,113 of 2,114 titles searched and supplied 2 cataloged reference counts. National Library of Spain returned a valid response for 220 of 220 titles searched and supplied 1 cataloged reference count.

The UK-specific OpenRouter search trial cost $0.026640 for 25 queries and added 0 Amazon counts beyond the 146 already identified. The table includes this search fee and all audit fees.

The catalog previously gave 11 pages for *The Story of Civilization*. The original MJF description is “11 v. :”. Its derived number_of_pages repeats the volume count. The verified print extent is 9,943 pages. This correction is separate from the newly filled fields. [Correction and source evidence](../data/metafinish_261211/accepted-corrections.json)

The evidence includes 16 translated-edition reference counts. Ratios based on different or unconfirmed editions carry low confidence. For matching print editions, the calculation uses the documented union of reference pages and the print extent. Missing operands retain the explicit zero score fallback. High confidence applies to the saved search coverage and arithmetic.

## Selected sources and paid searches

| Field | Source selected for the catalog | Additions |
|---|---|---:|
| Amazon rating counts | McAuley Kindle Store snapshot | 38 |
| Amazon rating counts | Public Amazon product pages | 33 |
| Amazon rating counts | Previously audited December reserve | 24 |
| Amazon rating counts | McAuley Books snapshot | 20 |
| Amazon rating counts | Indexed Amazon product pages | 17 |
| Amazon rating counts | KDPTop secondary Amazon snapshots | 14 |
| Print page totals | i-share-uiu.primo.exlibrisgroup.com | 6 |
| Print page totals | books.google.com | 6 |
| Print page totals | openlibrary.org | 5 |
| Print page totals | www.simonandschuster.com | 4 |
| Print page totals | id.lib.harvard.edu | 2 |
| Print page totals | uri.gbv.de | 1 |
| Print page totals | app.thebookpatch.com | 1 |
| Print page totals | www.lulu.com | 1 |
| Print page totals | www.streetnoisebooks.com | 1 |
| Print page totals | prod.abramsbooks.com | 1 |
| Print page totals | heritagebooks.org | 1 |
| Print page totals | www.pmpress.org | 1 |
| Print page totals | www.si.edu | 1 |
| Print page totals | www.wisconsinhistory.org | 1 |
| Print page totals | www.simonandschuster.biz | 1 |
| Print page totals | academic.macmillan.com | 1 |
| Print page totals | brill.com | 1 |
| Print page totals | www.penguinrandomhouse.com | 1 |
| Print page totals | www.bloomsbury.com | 1 |
| Print page totals | www.iuniverse.com | 1 |
| Print page totals | antelopehillpublishing.com | 1 |
| Print page totals | archive.org | 1 |
| Print page totals | nflibrary.ca | 1 |
| Print page totals | cup.columbia.edu | 1 |
| Print page totals | press.uchicago.edu | 1 |
| Print page totals | www.bannedthought.net | 1 |
| Print page totals | ead.nb.admin.ch | 1 |
| Print page totals | www.hendricksonpublishers.com | 1 |
| Print page totals | wksjk.ncpssd.cn | 1 |
| Print page totals | www.unige.ch | 1 |
| Print page totals | obnb.uk | 1 |
| Print page totals | irishtextssociety.org | 1 |
| Print page totals | www.marxists.org | 1 |
| Print page totals | www.gutenberg.org | 1 |
| Print page totals | wellcomecollection.org | 1 |
| Reference-page counts | German union records and linked contents | 9 |
| Reference-page counts | archive.org | 9 |
| Reference-page counts | na07.alma.exlibrisgroup.com | 7 |
| Reference-page counts | bvbr.bib-bvb.de | 6 |
| Reference-page counts | ocul-gue.primo.exlibrisgroup.com | 5 |
| Reference-page counts | scans.hebis.de | 3 |
| Reference-page counts | GBV Bowker ISBN contents | 3 |
| Reference-page counts | digitale-objekte.hbz-nrw.de | 3 |
| Reference-page counts | ci.nii.ac.jp | 3 |
| Reference-page counts | slv.alma.exlibrisgroup.com | 2 |
| Reference-page counts | na01.alma.exlibrisgroup.com | 2 |
| Reference-page counts | www.penguinrandomhouseretail.com | 2 |
| Reference-page counts | oszk.hu | 1 |
| Reference-page counts | www.loc.gov | 1 |
| Reference-page counts | raw.githubusercontent.com | 1 |
| Reference-page counts | churchland.org.za | 1 |
| Reference-page counts | www.si.edu | 1 |
| Reference-page counts | press.uchicago.edu | 1 |
| Reference-page counts | www.bannedthought.net | 1 |
| Reference-page counts | www.marxists.org | 1 |
| Reference-page counts | codecs.vanhamel.nl | 1 |
| Reference-page counts | catalog.wake.gov | 1 |
| Reference-page counts | www.penguinrandomhouse.com | 1 |
| Reference-page counts | archive.computerhistory.org | 1 |
| Reference-page counts | cdn.penguin.co.uk | 1 |
| Reference-page counts | www.energy.gov | 1 |
| Reference-page counts | www.ms.uky.edu | 1 |
| Reference-page counts | tcm.computerhistory.org | 1 |
| Reference-page counts | catalog.slcpl.org | 1 |
| Reference-page counts | www.kelmczasopisma.com | 1 |
| Reference-page counts | www.loa.org | 1 |
| Reference-page counts | www.cambridge.org | 1 |
| Reference-page counts | toc.library.ethz.ch | 1 |
| Reference-page counts | lawcat.berkeley.edu | 1 |
| Reference-page counts | ursinus.ecampus.com | 1 |
| Reference-page counts | assets.cambridge.org | 1 |
| Reference-page counts | library.lemoyne.edu | 1 |
| Reference-page counts | catalog-container.library.cornell.edu | 1 |
| Reference-page counts | catalog.freelibrary.org | 1 |
| Reference-page counts | sourcebooks.web.fordham.edu | 1 |
| Reference-page counts | api.pageplace.de | 1 |
| Reference-page counts | bne.alma.exlibrisgroup.com | 1 |

| Field | Search responses | Search cost | Audit responses | Audit cost |
|---|---:|---:|---:|---:|
| Amazon rating counts | 42 | $0.047347 | 25 | $0.003777 |
| Print page totals | 96 | $0.116320 | 13 | $0.001416 |
| Reference-page counts | 1,992 | $2.439707 | 20 | $0.004781 |

[Field-by-field search coverage](../data/metafinish_261211/coverage.json) · [Accepted evidence](../data/metafinish_261211/accepted.json) · [Score calculations](../data/metafinish_261211/score-changes.json) · [Verification](../data/metafinish_261211/verification.json) · [Source checks, receipts, and collection scripts](../data/metafinish_261211/collection.zip)

## Catalog changes

| Work | Author | Added fields | Prior score | New score | Verdict |
|---|---|---|---:|---:|---|
| <a id="nov-80a166662775"></a>Big Math | Steven Strogatz and Alex Townsend | Amazon rating counts 38 | 84.84 | 74.84 | Recommend |
| <a id="shelf-30c7a895dd66"></a>Faster, Better, Cheaper | Christoph Roser | Amazon rating counts 19 | 81.55 | 71.55 | Selective |
| <a id="rem-u1748"></a>In Pursuit of Unicorns: A Journey Through 50 Years of Biotechnology | Tim Harris | Reference-page counts 4 | 70.09 | 70.24 | Selective |
| <a id="nov-ae21458ed5c0"></a>Collision on Tenerife: The How and Why of the World's Worst Aviation Disaster | Jon Ziomek | Print page totals 286 | 68.19 | 68.19 | Recommend |
| <a id="rem-u1759"></a>Now It Can Be Told | Leslie R. Groves | Reference-page counts 10 | 65.80 | 66.23 | Selective |
| <a id="shelf-806238acdbc3"></a>Cognitive Gadgets: The Cultural Evolution of Thinking | Cecilia Heyes | Amazon rating counts 29 | 76.16 | 66.16 | Selective |
| <a id="nov-a666a3956bbf"></a>Lightning Beneath the Sea | James M. Tabor | Reference-page counts 7 | 65.76 | 66.14 | Recommend |
| <a id="progress-0080"></a>Pop Internationalism | Paul R. Krugman | Reference-page counts 1 | 66.04 | 66.13 | Selective |
| <a id="shelf-4ff026f9d6bb"></a>Kingdom of Characters | Jing Tsu | Amazon rating counts 242 | 70.44 | 65.44 | Recommend |
| <a id="rest-170-131"></a>Mind in Motion | Barbara Tversky | Amazon rating counts 103 | 70.37 | 65.37 | Selective |
| <a id="intake-0062"></a>Tolbert Lanston and the Monotype | Richard L. Hopkins | Reference-page counts 2 | 64.56 | 64.73 | Low priority |
| <a id="progress-0499"></a>The Computer and the Brain | John von Neumann | Reference-page counts 2 | 64.07 | 64.49 | Low priority |
| <a id="nov-6c64efb12447"></a>Tiny Gardens Everywhere: The Past, Present, and Future of the Self-Provisioning City | Kate Brown | Reference-page counts 38 | 61.57 | 63.83 | Consider |
| <a id="shelf-817edbb1855f"></a>The Anxious Triumph: A Global History of Capitalism, 1860-1914 | Donald Sassoon | Amazon rating counts 41 | 73.12 | 63.12 | Low priority |
| <a id="nd85651861f"></a>The Enigma of Reason | Hugo Mercier and Dan Sperber | Amazon rating counts 309 | 67.09 | 62.09 | Low priority |
| <a id="shelf-97cdb9bf09b7"></a>The Everything War: Amazon’s Ruthless Quest to Own the World and Remake Corporate Power | Dana Mattioli | Amazon rating counts 299 | 66.71 | 61.71 | Low priority |
| <a id="nov-e9f75698272d"></a>The Story of Birds: A New History from Their Dinosaur Origins to the Present | Steve Brusatte | Amazon rating counts 434 | 66.11 | 61.11 | Consider |
| <a id="shelf-0c9903b31d14"></a>Rulers, Religion, and Riches | Jared Rubin | Amazon rating counts 30 | 71.09 | 61.09 | Low priority |
| <a id="shelf-b073629c71f7"></a>The Dynamics of Ancient Empires: State Power from Assyria to Byzantium | Ian Morris; Walter Scheidel (editors) | Amazon rating counts 12 | 70.48 | 60.48 | Low priority |
| <a id="rest-34-28"></a>Coercion, Capital, and European States | Charles Tilly | Amazon rating counts 53 | 70.38 | 60.38 | Low priority |
| <a id="progress-0594"></a>Naval Engineering and American Sea Power | R. W. King (editor) | Reference-page counts 33 | 58.94 | 60.29 | Low priority |
| <a id="progress-0716"></a>Porsche: Excellence Was Expected | Karl Ludvigsen | Reference-page counts 1 | 60.18 | 60.19 | Low priority |
| <a id="q0220"></a>The Years of Lyndon Johnson (series) | Robert A. Caro | Reference-page counts 309 | 58.33 | 60.14 | Low priority |
| <a id="shelves-univac"></a>A Few Good Men from Univac | David E. Lundstrom | Reference-page counts 0 | 60.10 | 60.10 | Low priority |
| <a id="intake-0552"></a>The Seven Sisters | Anthony Sampson | Reference-page counts 10 | 59.41 | 59.89 | Low priority |
| <a id="shelf-49223c76f9aa"></a>Bloomberg | Michael Bloomberg and Matthew Winkler | Amazon rating counts 326 | 63.65 | 58.65 | Low priority |
| <a id="nov-0a6f8b31e6bd"></a>The World Was Going Our Way | Christopher Andrew and Vasili Mitrokhin | Amazon rating counts 121 | 63.40 | 58.40 | Consider |
| <a id="n59d0108e56"></a>Computing in the Middle Ages | Severo M. Ornstein | Reference-page counts 2 | 58.05 | 58.18 | Low priority |
| <a id="shelf-1e74b556466b"></a>Incerto (Series) | Nassim Nicholas Taleb | Reference-page counts 148 | 55.57 | 57.15 | Low priority |
| <a id="rem-u0515"></a>Source Code: My Beginnings | Bill Gates | Amazon rating counts 3,923 | 57.09 | 57.09 | Consider |
| <a id="complete-455-214"></a>The Abyss: Nuclear Crisis Cuba 1962 | Max Hastings | Amazon rating counts 172 | 61.72 | 56.72 | Low priority |
| <a id="shelf-eea55ad5e3ae"></a>The Elon Musk Blog Series: Wait But Why | Tim Urban | Amazon rating counts 889 | 61.39 | 56.39 | Low priority |
| <a id="nb7b779180b"></a>1942: Crux of War | Jonathan Parshall | Amazon rating counts 164 | 61.20 | 56.20 | Low priority |
| <a id="n1d273f3e77"></a>New Thinking | Dagogo Altraide | Amazon rating counts 800 | 61.08 | 56.08 | Low priority |
| <a id="g0236"></a>Delivering Happiness | Tony Hsieh | Reference-page counts 2 | 55.85 | 56.00 | Low priority |
| <a id="progress-0753"></a>Business at the Speed of Thought | Bill Gates | Amazon rating counts 320 | 60.92 | 55.92 | Low priority |
| <a id="nov-2e1908212b4a"></a>Torched | Jonathan Vigliotti | Print page totals 320 | 55.83 | 55.83 | Consider |
| <a id="q0414"></a>Stalin, Vol. I: Paradoxes of Power, 1878–1928 | Stephen Kotkin | Reference-page counts 174 | 52.14 | 55.71 | Low priority |
| <a id="nov-9f94fc6cade0"></a>The Pen: A Human History | Simon Garfield | Amazon rating counts 24 | 65.40 | 55.40 | Consider |
| <a id="ndd2463e2b7"></a>Oliver Heaviside: Sage in Solitude | Paul J. Nahin | Reference-page counts 59 | 51.60 | 55.29 | Low priority |
| <a id="complete-411-308"></a>Killed by a Traffic Engineer: Shattering the Delusion that Science Underlies Our Transportation System | Wes Marshall | Amazon rating counts 146 | 59.64 | 54.64 | Low priority |
| <a id="rest-183-136"></a>Science, the Endless Frontier | Vannevar Bush | Amazon rating counts 23 | 64.54 | 54.54 | Low priority |
| <a id="rest-71-63"></a>Buddhism: A Journey through History | Donald S. Lopez Jr. | Amazon rating counts 42 | 64.45 | 54.45 | Low priority |
| <a id="complete-437-318"></a>The Complete Guide to Absolutely Everything (Abridged): Adventures in Math and Science | Adam Rutherford; Hannah Fry | Amazon rating counts 101 | 59.28 | 54.28 | Low priority |
| <a id="g1128"></a>Poor Charlie's Almanack | Charles T. Munger; Peter D. Kaufman (editor) | Amazon rating counts 101 | 59.18 | 54.18 | Consider |
| <a id="intake-0234"></a>Time's Echo | Jeremy Eichler | Amazon rating counts 309 | 58.53 | 53.53 | Low priority |
| <a id="shelf-963f1a9bc7e6"></a>On What Matters | Derek Parfit | Print page totals 1,833, Reference-page counts 156 | 51.75 | 53.45 | Low priority |
| <a id="nov-59c25f3e25c1"></a>Voice of a Century: The Life and Artistry of Marian Anderson | Anthony Tommasini | Reference-page counts 24 | 51.87 | 53.24 | Consider |
| <a id="nov-946c0f9719cf"></a>Why Does He Do That? Inside the Minds of Angry and Controlling Men | Lundy Bancroft | Print page totals 408 | 52.06 | 52.55 | Consider |
| <a id="nc6bb6d36bc"></a>Digital Minimalism | Cal Newport | Amazon rating counts 7,300 | 51.83 | 51.83 | Vetoed (counterfactual) |
| <a id="nov-5526c1d5c84f"></a>Everybody Loses: The Tumultuous Rise of American Sports Gambling | Danny Funt | Amazon rating counts 200 | 56.68 | 51.68 | Consider |
| <a id="nov-ecf22f2aaa48"></a>This Idea Must Die: Scientific Theories That Are Blocking Progress | John Brockman (editor) | Amazon rating counts 223 | 56.52 | 51.52 | Consider |
| <a id="nov-ba4b14e20735"></a>Empire of Ashes | James M. Scott | Amazon rating counts 61 | 61.01 | 51.01 | Consider |
| <a id="rem-u1669"></a>On Intelligence | Colonel John Hughes-Wilson | Reference-page counts 14 | 50.35 | 50.88 | Low priority |
| <a id="shelf-5c12fb7e4f65"></a>English Pastoral: An Inheritance | James Rebanks | Reference-page counts 1 | 50.53 | 50.60 | Low priority |
| <a id="progress-0028"></a>The Locomotive Pioneers: Early Steam Locomotive Development 1801–1851 | Anthony Burton | Reference-page counts 1 | 50.20 | 50.30 | Low priority |
| <a id="progress-0021"></a>A History of Agriculture in Europe and America | Norman Scott Brien Gras | Reference-page counts 61 | 47.81 | 50.27 | Low priority |
| <a id="nov-bd0c964bda77"></a>The Rush | Nathaniel Philbrick | Amazon rating counts 200 | 55.22 | 50.22 | Consider |
| <a id="nov-52d06b457229"></a>Outsider | Brett Popplewell | Print page totals 375 | 50.11 | 50.11 | Consider |
| <a id="shelf-764a452b2351"></a>Cosmology, the Science of the Universe | Edward R. Harrison | Reference-page counts 57 | 48.02 | 50.03 | Low priority |
| <a id="rest-77-69"></a>Pronoun Trouble | John McWhorter | Amazon rating counts 178 | 54.72 | 49.72 | Poor fit |
| <a id="shelf-b681c2c4974f"></a>Growth of Economic Thought | Henry William Spiegel | Amazon rating counts 15 | 59.47 | 49.47 | Poor fit |
| <a id="q0123"></a>The Third Reich trilogy | Richard J. Evans | Reference-page counts 420 | 46.20 | 49.44 | Poor fit |
| <a id="shelf-7ccac0f123e4"></a>Self-Help Is Like a Vaccine | Bryan Caplan | Print page totals 196 | 49.35 | 49.35 | Vetoed (counterfactual) |
| <a id="shelf-de6d3380c9a5"></a>The Age of Revolution, 1789–1848 | Eric J. Hobsbawm | Amazon rating counts 574 | 54.29 | 49.29 | Poor fit |
| <a id="g0034"></a>Albert Einstein | Banesh Hoffmann; Helen Dukas | Reference-page counts 1 | 48.72 | 48.80 | Poor fit |
| <a id="rest-103-119"></a>Quantum Computing: From Colossus to Qubits | John Gribbin | Reference-page counts 12 | 47.96 | 48.72 | Poor fit |
| <a id="nov-373b27f9498a"></a>Life to the Limit | Jenson Button | Amazon rating counts 3,278, Print page totals 344 | 48.26 | 48.26 | Low priority |
| <a id="nov-96e194b174f1"></a>What Your Food Ate: How to Heal Our Land and Reclaim Our Health | David R. Montgomery and Anne Biklé | Amazon rating counts 78 | 58.02 | 48.02 | Low priority |
| <a id="nov-115c098eff03"></a>The Hidden Roots of White Supremacy and the Path to a Shared American Future | Robert P. Jones | Print page totals 387 | 45.10 | 47.99 | Low priority |
| <a id="shelf-33249e720ac1"></a>History of The Fed | Allan H. Meltzer | Print page totals 2,120, Reference-page counts 40 | 46.98 | 47.36 | Poor fit |
| <a id="finish-470-13"></a>Slow Productivity: The Lost Art of Accomplishment Without Burnout | Cal Newport | Amazon rating counts 3,654 | 47.19 | 47.19 | Vetoed (counterfactual) |
| <a id="nov-5de63206356d"></a>Race?: Debunking a Scientific Myth | Ian Tattersall and Rob DeSalle | Amazon rating counts 16 | 57.14 | 47.14 | Low priority |
| <a id="intake-0822"></a>The History of Mathematical Proof in Ancient Traditions | Karine Chemla (editor) | Reference-page counts 46 | 45.58 | 47.09 | Poor fit |
| <a id="nov-9a6c526bc65e"></a>Equality: The History of an Elusive Idea | Darrin M. McMahon | Amazon rating counts 24 | 56.91 | 46.91 | Low priority |
| <a id="rest-101-86"></a>The Muscle Ladder | Jeff Nippard | Amazon rating counts 1,095 | 46.87 | 46.87 | Vetoed (counterfactual) |
| <a id="nov-7b7a1b773509"></a>The Devil at His Elbow | Valerie Bauerlein | Amazon rating counts 1,585 | 46.49 | 46.49 | Low priority |
| <a id="nov-615947476552"></a>Murderland | Caroline Fraser | Amazon rating counts 1,625 | 46.30 | 46.30 | Low priority |
| <a id="nov-a0d522e11be4"></a>Trail of the Lost | Andrea Lankford | Amazon rating counts 263 | 51.09 | 46.09 | Low priority |
| <a id="nov-8cd1c91e0875"></a>Soft Targets: Guns in America and the Kids Caught in the Crossfire | Camila Kerwin | Print page totals 250 | 45.91 | 45.91 | Low priority |
| <a id="nov-277298443e06"></a>Before New York | Eric W. Sanderson | Print page totals 800 | 45.68 | 45.68 | Low priority |
| <a id="rem-u1418"></a>D-Day, June 6, 1944: The Battle for the Normandy Beaches | Stephen E. Ambrose | Amazon rating counts 2,075 | 45.35 | 45.35 | Poor fit |
| <a id="rem-u0174"></a>Steal Like An Artist | Austin Kleon | Reference-page counts 2 | 45.00 | 45.23 | Poor fit |
| <a id="shelf-0b8bbe07ebf4"></a>Runnin' Down a Dream: How to Thrive in a Career You Actually Love | Bill Gurley | Reference-page counts 14 | 43.64 | 44.67 | Poor fit |
| <a id="n2391d59b6d"></a>Native Nations: A Millennium in North America | Kathleen DuVal | Amazon rating counts 266 | 49.64 | 44.64 | Poor fit |
| <a id="shelf-5e5e5764014e"></a>Atomic Shield | Richard G. Hewlett and Francis Duncan | Reference-page counts 69 | 42.75 | 44.62 | Poor fit |
| <a id="shelf-a36815c2c722"></a>The Story of Ferrari | Stuart Codling | Amazon rating counts 304 | 49.59 | 44.59 | Poor fit |
| <a id="nbd31732549"></a>Logic: A Very Short Introduction | Graham Priest | Amazon rating counts 405 | 49.53 | 44.53 | Poor fit |
| <a id="nov-4c9743106dea"></a>Four-Letter Nation | Steven H. Jaffe | Print page totals 336 | 44.08 | 44.08 | Low priority |
| <a id="shelf-7c13083881ce"></a>The Born-Einstein Letters,1916-1955 | Albert Einstein; Max Born | Amazon rating counts 26 | 53.77 | 43.77 | Poor fit |
| <a id="q0695"></a>Victory in the Kitchen | Annie Gray | Reference-page counts 49 | 41.27 | 43.72 | Poor fit |
| <a id="shelf-feeb63393a56"></a>Poland: God's Playground | Norman Davies | Print page totals 1,390 | 43.25 | 43.25 | Poor fit |
| <a id="nov-e7168dfa7d94"></a>The Mixed Marriage Project: A Memoir of Love, Race, and Family | Dorothy Roberts | Reference-page counts 7 | 42.69 | 43.15 | Low priority |
| <a id="complete-307-208"></a>The History of the Standard Oil Company | Ida M. Tarbell | Amazon rating counts 45 | 53.06 | 43.06 | Poor fit |
| <a id="complete-286-246"></a>The 1619 Project: A Critique | Phillip W. Magness | Reference-page counts 16 | 41.21 | 42.92 | Poor fit |
| <a id="complete-278-263"></a>The Button | William J. Perry; Tom Z. Collina | Amazon rating counts 130 | 47.79 | 42.79 | Poor fit |
| <a id="resume-246-1"></a>Galileo and the Science Deniers | Mario Livio | Amazon rating counts 260 | 47.48 | 42.48 | Poor fit |
| <a id="nov-73e83be545cc"></a>The Liberty of the Ancients Compared with that of the Moderns | Benjamin Constant | Print page totals 49 | 41.53 | 41.53 | Low priority |
| <a id="shelf-011ae997023e"></a>Money, Whence It Came, Where It Went | John Kenneth Galbraith | Amazon rating counts 84 | 51.19 | 41.19 | Poor fit |
| <a id="nov-a17879f1ae06"></a>True Crime: A Memoir | Patricia Cornwell | Amazon rating counts 2,242 | 41.00 | 41.00 | Low priority |
| <a id="continue-chaos"></a>Chaos &amp; Complexity: Discovering the Surprising Patterns of Science and Technology | Brian H. Kaye | Reference-page counts 27 | 40.02 | 40.93 | Poor fit |
| <a id="n3db9c6323f"></a>Tits Up | Sarah Thornton | Amazon rating counts 116 | 45.88 | 40.88 | Poor fit |
| <a id="n96cfa518ce"></a>Red Eagles: America's Secret MiGs | Steve Davies | Amazon rating counts 238 | 45.59 | 40.59 | Poor fit |
| <a id="intake-0165"></a>God and Golem, Inc. | Norbert Wiener | Amazon rating counts 31 | 49.62 | 39.62 | Poor fit |
| <a id="n2e430d8ba8"></a>By the Fire We Carry | Rebecca Nagle | Amazon rating counts 128 | 44.37 | 39.37 | Poor fit |
| <a id="g1245"></a>A Mathematician's Apology | G. H. Hardy | Reference-page counts 2 | 38.85 | 39.25 | Poor fit |
| <a id="complete-434-316"></a>Knife: Meditations After an Attempted Murder | Salman Rushdie | Amazon rating counts 3,813 | 39.20 | 39.20 | Vetoed (counterfactual) |
| <a id="rem-u1858"></a>Win the Inside Game: How to Move from Surviving to Thriving and Free Yourself Up to Perform | Steve Magness | Reference-page counts 21 | 37.84 | 39.15 | Vetoed (counterfactual) |
| <a id="n631d3b593d"></a>Capital, Volume I | Karl Marx | Amazon rating counts 1,334 | 38.58 | 38.58 | Poor fit |
| <a id="nov-8d5cbe51064b"></a>The Havana Syndrome | Michael Rey and Oriana Zill de Granados | Reference-page counts 21 | 37.21 | 38.46 | Vetoed (counterfactual) |
| <a id="shelf-ed13dc0ee9fd"></a>Who Governs Britain? | Anthony King | Amazon rating counts 155 | 43.38 | 38.38 | Poor fit |
| <a id="progress-0470"></a>Act of Creation a Study of the Conscious | Arthur Koestler | Amazon rating counts 3, Reference-page counts 20 | 57.65 | 38.18 | Poor fit |
| <a id="rem-u1109"></a>Hold Me Tight: Your Guide to the Most Successful Approach to Building Loving Relationships | Sue Johnson | Amazon rating counts 2,119 | 37.95 | 37.95 | Vetoed (counterfactual) |
| <a id="nov-b63b59fa1f72"></a>The Book of Birds: A Field Guide to Wonder and Loss | Robert Macfarlane and Jackie Morris | Amazon rating counts 202 | 42.88 | 37.88 | Low priority |
| <a id="complete-706-112"></a>50 Popular Beliefs That People Think Are True | Guy P. Harrison | Amazon rating counts 299 | 42.87 | 37.87 | Poor fit |
| <a id="n36855b3892"></a>The Cambridge Handbook of Information and Computer Ethics | Luciano Floridi (editor) | Amazon rating counts 7 | 57.46 | 37.46 | Poor fit |
| <a id="g0208"></a>Tribe of Mentors | Tim Ferriss | Reference-page counts 2 | 37.29 | 37.36 | Vetoed (counterfactual) |
| <a id="nov-4ab9f9c6a889"></a>American Oz | Michael Sean Comerford | Print page totals 530 | 37.31 | 37.31 | Low priority |
| <a id="shelf-bb2609209b04"></a>Bitcoin: The future of money? | Dominic Frisby | Amazon rating counts 379 | 42.20 | 37.20 | Poor fit |
| <a id="nov-e70ed1c7eead"></a>Shattering the Myth of Race: Genetic Realities and Biblical Truth | David Unander | Print page totals 127 | 37.19 | 37.19 | Low priority |
| <a id="n1a1ff6b0a3"></a>Having It All | Corinne Low | Amazon rating counts 57 | 47.11 | 37.11 | Poor fit |
| <a id="rem-u1742"></a>How Iceland Changed the World | Egill Bjarnason | Reference-page counts 2 | 36.77 | 36.91 | Poor fit |
| <a id="shelf-43fff21dd572"></a>Fragments of an Anarchist Anthropology | David Graeber | Reference-page counts 0 | 36.36 | 36.36 | Poor fit |
| <a id="q0585"></a>Common Ground | J. Anthony Lukas | Reference-page counts 1 | 36.27 | 36.30 | Poor fit |
| <a id="nov-126370f16d94"></a>True North: On the Road in Canada | Paul Theroux | Amazon rating counts 158 | 41.28 | 36.28 | Low priority |
| <a id="complete-440-319"></a>Invisible Doctrine: The Secret History of Neoliberalism | George Monbiot; Peter Hutchison | Amazon rating counts 622 | 40.70 | 35.70 | Poor fit |
| <a id="nov-1638b067df0e"></a>The Castle | Jon Ronson | Amazon rating counts 293 | 40.46 | 35.46 | Low priority |
| <a id="nov-584b96328389"></a>The Phantom | Bob Drury and Tom Clavin | Amazon rating counts 44 | 45.38 | 35.38 | Low priority |
| <a id="shelf-22ce3507a296"></a>The Story of Civilization | Will Durant; Ariel Durant | Reference-page counts 428, Print page totals 9,943 (corrected) | 34.42 | 35.28 | Poor fit |
| <a id="nov-ed3e19b054a7"></a>Hell’s Half-Acre | Susan Jonusas | Amazon rating counts 650 | 40.22 | 35.22 | Low priority |
| <a id="ndfbfa6b28e"></a>The Nature of Rationality | Robert Nozick | Amazon rating counts 11 | 45.21 | 35.21 | Poor fit |
| <a id="complete-418-312"></a>Atomic Days: The Untold Story of the Most Toxic Place in America | Joshua Frank | Amazon rating counts 22 | 45.03 | 35.03 | Poor fit |
| <a id="shelf-e82571373003"></a>Medieval Horizons: Why the Middle Ages Matter | Ian Mortimer | Amazon rating counts 70 | 45.00 | 35.00 | Poor fit |
| <a id="g0926"></a>Status Anxiety | Alain De Botton | Reference-page counts 2 | 34.53 | 34.66 | Vetoed (counterfactual) |
| <a id="rest-117-97"></a>All Desire Is a Desire for Being | René Girard; Cynthia L. Haven (editor) | Amazon rating counts 100 | 39.43 | 34.43 | Poor fit |
| <a id="nov-4b5068617e53"></a>On War and Leadership: The Words of Combat Commanders from Frederick the Great to Norman Schwarzkopf | Michael Owen Connelly | Print page totals 347 | 31.11 | 34.11 | Low priority |
| <a id="intake-0541"></a>Interviews with Francis Bacon | David Sylvester | Reference-page counts 3 | 33.57 | 34.04 | Poor fit |
| <a id="shelf-018a88993f02"></a>Pragmatism an Introduction | Michael Bacon | Amazon rating counts 38 | 43.99 | 33.99 | Poor fit |
| <a id="rem-u1756"></a>Men of Mathematics | E. T. Bell | Reference-page counts 2 | 33.50 | 33.57 | Poor fit |
| <a id="shelf-07730c0b8506"></a>The Precarious Balance | Ludwig Dehio | Amazon rating counts 2 | 52.73 | 32.73 | Poor fit |
| <a id="intake-0253"></a>You Just Need to Lose Weight | Aubrey Gordon | Reference-page counts 29 | 30.14 | 32.73 | Poor fit |
| <a id="q1029"></a>Tao Te Ching | Traditionally Laozi | Amazon rating counts 1,279, Reference-page counts 6 | 29.79 | 32.24 | Vetoed (counterfactual) |
| <a id="intake-0049"></a>The Six Mountain-Travel Books | Eric Shipton | Amazon rating counts 29 | 42.01 | 32.01 | Poor fit |
| <a id="nov-16d54146e981"></a>Delivery Man: The Enemy-Alien Nisei Translator Who Saved His Battalion in World War II | Rory Laverty | Reference-page counts 6 | 31.33 | 31.69 | Low priority |
| <a id="rest-946-121"></a>Astra Castra: Experiments and Adventures in the Atmosphere | Christopher Hatton Turnor | Reference-page counts 6 | 31.35 | 31.58 | Poor fit |
| <a id="complete-257-236"></a>The Divided Brain and the Search for Meaning | Iain McGilchrist | Amazon rating counts 1,033 | 31.32 | 31.32 | Vetoed (counterfactual) |
| <a id="nov-63d341c647d8"></a>A Modern Anarchism | Daniel Baryon (Anark) | Print page totals 256 | 31.31 | 31.31 | Vetoed (counterfactual) |
| <a id="rem-u0273"></a>The Anxious Generation: How the Great Rewiring of Childhood Is Causing an Epidemic of Mental Illness | Jonathan Haidt | Amazon rating counts 14,098 | 30.97 | 30.97 | Vetoed (counterfactual) |
| <a id="nov-2b0bfedd506d"></a>Abandoning a Cat: A Personal Story | Haruki Murakami | Amazon rating counts 154 | 35.67 | 30.67 | Low priority |
| <a id="finish-444-7"></a>Eat It!: The Most Sustainable Diet and Workout Ever Made: Burn Fat, Get Strong, and Enjoy Your Favorite Foods Guilt Free | Jordan Syatt; Michael Vacanti | Print page totals 223 | 30.33 | 30.33 | Vetoed (counterfactual) |
| <a id="shelf-624a1d00757b"></a>Everything Is Fucked | Mark Manson | Reference-page counts 37 | 27.55 | 30.12 | Vetoed (counterfactual) |
| <a id="bg784d69e08d"></a>The Slight Edge | Jeff Olson with John David Mann | Reference-page counts 2 | 29.89 | 30.03 | Vetoed (counterfactual) |
| <a id="g0769"></a>The Line Becomes a River | Francisco Cantú | Reference-page counts 5 | 29.50 | 29.89 | Poor fit |
| <a id="ndfa81f98b3"></a>Capital, Volume II | Karl Marx | Amazon rating counts 369 | 34.89 | 29.89 | Poor fit |
| <a id="shelf-751f454cc842"></a>The Question Behind the Question | John G. Miller | Amazon rating counts 3,221 | 29.83 | 29.83 | Vetoed (counterfactual) |
| <a id="bgc708ddec69"></a>The Lombardi Rules | Vince Lombardi Jr. | Amazon rating counts 485 | 34.67 | 29.67 | Poor fit |
| <a id="shelf-901f895e1430"></a>Autobiography of a Restless Mind: Reflections on the Human Condition, Volumes 1 and 2 | Dee Hock | Print page totals 510 | 29.63 | 29.63 | Poor fit |
| <a id="finish-502-24"></a>Religion and Science | Bertrand Russell | Amazon rating counts 59 | 39.43 | 29.43 | Vetoed (counterfactual) |
| <a id="finish-410-4"></a>Saving Ourselves from Suicide - Before and After: How to Ask for Help, Recognize Warning Signs, and Navigate Grief | Linda Pacha | Amazon rating counts 183 | 34.19 | 29.19 | Vetoed (counterfactual) |
| <a id="complete-395-301"></a>A Thousand Pounds of Dynamite | Adam Higginbotham | Amazon rating counts 718 | 33.92 | 28.92 | Poor fit |
| <a id="q0496"></a>Limeys: The Conquest of Scurvy | David I. Harvie | Reference-page counts 33 | 26.79 | 28.84 | Poor fit |
| <a id="n80f32c33f2"></a>The Five Love Languages | Gary Chapman | Amazon rating counts 932 | 33.78 | 28.78 | Vetoed (counterfactual) |
| <a id="shelf-a2900b9ae77f"></a>1587: A Year of No Significance | Ray Huang | Amazon rating counts 78 | 38.40 | 28.40 | Poor fit |
| <a id="nov-c7997da8c6a5"></a>Phases: An Intimate Memoir From the Grammy Award-Winning Singer Brandy | Brandy | Print page totals 362 | 28.31 | 28.31 | Vetoed (counterfactual) |
| <a id="rem-u1203"></a>From a Rock to a Hard Place: The 1984/85 Miners' Strike | Beverley Trounce | Reference-page counts 1 | 28.17 | 28.28 | Poor fit |
| <a id="shelf-491c2fe5e3d7"></a>UAE Culture Shock | Gina Crocetti Benesh | Reference-page counts 3 | 27.92 | 28.21 | Poor fit |
| <a id="g0101"></a>Personal Memoirs of U.S. Grant | Ulysses S. Grant | Reference-page counts 2 | 27.73 | 27.84 | Poor fit |
| <a id="q0928"></a>In Cold Blood | Truman Capote | Reference-page counts 0 | 27.69 | 27.69 | Low priority |
| <a id="shelf-afead1703246"></a>Swisstory, History of Switzerland | Laurie Theurer | Print page totals 266 | 27.29 | 27.29 | Poor fit |
| <a id="progress-0363"></a>New hopes for a changing world | Bertrand Russell | Amazon rating counts 15 | 36.53 | 26.53 | Poor fit |
| <a id="complete-291-268"></a>Republic of Lies | Anna Merlan | Amazon rating counts 342 | 31.35 | 26.35 | Poor fit |
| <a id="nov-2f8809465e06"></a>The Redeemed Man | Joel R. Beeke, Richard D. Phillips and Paul M. Smalley | Print page totals 296 | 26.17 | 26.17 | Vetoed (counterfactual) |
| <a id="shelf-dd150130c03b"></a>Meno and Other Dialogues: Charmides, Laches, Lysis, Meno | Plato; Robin Waterfield, translator | Amazon rating counts 58 | 35.96 | 25.96 | Poor fit |
| <a id="rem-u0140"></a>Theodore Roosevelt Trilogy | Edmund Morris | Amazon rating counts 325, Reference-page counts 448 | 27.25 | 25.80 | Poor fit |
| <a id="nov-dca384cf11a7"></a>Some Things Don’t Burn: Art, Activism, and Arson at the Bugle American | Aurore Sibley | Print page totals 208 | 25.58 | 25.58 | Low priority |
| <a id="rem-u0093-b"></a>The Legend of Zelda: Encyclopedia | Nintendo | Amazon rating counts 9,866 | 25.58 | 25.58 | Vetoed (counterfactual) |
| <a id="complete-425-314"></a>Grief Is for People | Sloane Crosley | Amazon rating counts 734 | 30.57 | 25.57 | Vetoed (counterfactual) |
| <a id="rem-u0973"></a>The Gulag Archipelago: (Abridged edition) | Aleksandr Solzhenitsyn | Amazon rating counts 695 | 29.93 | 24.93 | Poor fit |
| <a id="n5ae9ada90f"></a>Remix Judaism | Roberta Rosenthal Kwall | Amazon rating counts 29 | 34.87 | 24.87 | Vetoed (counterfactual) |
| <a id="shelf-1fdc0bf811e6"></a>The Shadow of Consciousness | Peter Hankins | Amazon rating counts 11 | 34.85 | 24.85 | Poor fit |
| <a id="n07829fa11f"></a>The Heart of the Buddha's Teaching | Thich Nhat Hanh | Reference-page counts 8 | 24.18 | 24.79 | Vetoed (counterfactual) |
| <a id="g0958"></a>Striking Thoughts | Bruce Lee; John Little (editor) | Amazon rating counts 2,414 | 24.67 | 24.67 | Vetoed (counterfactual) |
| <a id="g1103"></a>The Oxford History of Britain, Volume I: Roman and Anglo-Saxon Britain | Peter Salway; John Blair | Reference-page counts 3 | 24.12 | 24.53 | Poor fit |
| <a id="n19c3556a21"></a>Quiet Street | Nick McDonell | Amazon rating counts 47 | 34.52 | 24.52 | Poor fit |
| <a id="rem-u0205"></a>Industrial Society and Its Future | Ted Kaczynski | Print page totals 90 | 24.37 | 24.37 | Vetoed (counterfactual) |
| <a id="q1093"></a>Three Cups of Tea | Greg Mortenson; David Oliver Relin | Amazon rating counts 4,327 | 24.35 | 24.35 | Vetoed (counterfactual) |
| <a id="complete-639-36"></a>Ancient Egypt: A Very Short Introduction | Ian Shaw | Amazon rating counts 57 | 34.09 | 24.09 | Poor fit |
| <a id="nov-ccef9a4e08b2"></a>Septuagint | Various ancient Jewish translators and authors | Print page totals 1,408 | 23.98 | 23.98 | Vetoed (counterfactual) |
| <a id="complete-364-289"></a>The Big Miss | Hank Haney | Amazon rating counts 2,034 | 23.64 | 23.64 | Vetoed (counterfactual) |
| <a id="shelf-99c09f143da1"></a>Modern Japanese Diaries | Donald Keene | Reference-page counts 4 | 23.22 | 23.37 | Poor fit |
| <a id="complete-776-152"></a>The Meaning of Things: Applying Philosophy to Life | A. C. Grayling | Amazon rating counts 340 | 28.29 | 23.29 | Vetoed (counterfactual) |
| <a id="finish-429-6"></a>RP Vegan | Lori Shaw | Amazon rating counts 22, Print page totals 116 | 33.24 | 23.24 | Vetoed (counterfactual) |
| <a id="shelf-36b1ecb96953"></a>A Beginner’s Guide to Japan | Pico Iyer | Reference-page counts 3 | 22.62 | 22.91 | Poor fit |
| <a id="shelf-46cfe8aff23d"></a>Living Beautifully with Uncertainty and Change | Pema Chödrön | Amazon rating counts 1,931 | 22.61 | 22.61 | Vetoed (counterfactual) |
| <a id="shelf-0b0bf712d9ff"></a>The Living Mountain | Nan Shepherd | Reference-page counts 14 | 18.94 | 21.89 | Poor fit |
| <a id="progress-0484"></a>Out of the Blue Too | David Martin Jones; Chris Long; Ian Stonor (editors) | Amazon rating counts 540 | 26.54 | 21.54 | Poor fit |
| <a id="progress-0214"></a>Perfect Health Diet | Paul Jaminet | Reference-page counts 52 | 18.93 | 21.36 | Vetoed (counterfactual) |
| <a id="n4b4d8691d3"></a>Decolonial Feminism | Françoise Vergès | Amazon rating counts 108 | 26.33 | 21.33 | Vetoed (counterfactual) |
| <a id="shelf-56b7cdee1ccf"></a>Since Yesterday, the 1930s in America | Frederick Lewis Allen | Amazon rating counts 868 | 26.20 | 21.20 | Poor fit |
| <a id="complete-768-54"></a>Sexuality: A Very Short Introduction | Veronique Mottier | Amazon rating counts 69 | 30.27 | 20.27 | Poor fit |
| <a id="shelf-37ce0a400d89"></a>Excelsior! The Amazing Life of Stan Lee | Stan Lee and George Mair | Amazon rating counts 291 | 24.93 | 19.93 | Poor fit |
| <a id="bg7a2c772284"></a>Retreat to Commitment | William Warren Bartley III | Amazon rating counts 7 | 39.87 | 19.87 | Poor fit |
| <a id="nbf3cf4826a"></a>Ecclesiastes | Qoheleth (anonymous ancient author) | Print page totals 22 | 19.57 | 19.57 | Vetoed (counterfactual) |
| <a id="shelf-058610cb2399"></a>Reading Dante (The Open Yale Courses Series) | Giuseppe Mazzotta | Reference-page counts 10 | 18.89 | 19.55 | Poor fit |
| <a id="n16aba532a9"></a>John Buridan | Gyula Klima | Amazon rating counts 1 | 39.34 | 19.34 | Poor fit |
| <a id="complete-588-102"></a>Natural Selections: Selfish Altruists, Honest Liars, and Other Realities of Evolution | David P. Barash | Amazon rating counts 3 | 39.14 | 19.14 | Poor fit |
| <a id="rem-u0416"></a>Black Inventors: Crafting Over 200 Years of Success | Keith C. Holmes, Roslyn Morrison, et al. | Amazon rating counts 328, Reference-page counts 5 | 23.47 | 19.03 | Poor fit |
| <a id="shelf-1db936e62982"></a>Travelling While Black | Nanjala Nyabola | Amazon rating counts 52, Reference-page counts 2 | 28.52 | 18.69 | Poor fit |
| <a id="complete-862-222"></a>It Was a Long Time Ago, and It Never Happened Anyway: Russia and the Communist Past | David Satter | Amazon rating counts 90 | 28.47 | 18.47 | Poor fit |
| <a id="shelf-2316edf3a1ec"></a>The Writings of Thomas Paine - Volume 2 (1779-1792): the Rights of Man | Thomas Paine; Moncure Daniel Conway, editor | Amazon rating counts 125 | 23.44 | 18.44 | Poor fit |
| <a id="intake-0236"></a>White Poverty | William J. Barber II; Jonathan Wilson-Hartgrove | Amazon rating counts 337 | 23.00 | 18.00 | Poor fit |
| <a id="nov-0bdc92df9c35"></a>Professional Idiot | Stephen Glover and David Peisner | Amazon rating counts 2,461 | 17.27 | 17.27 | Vetoed (counterfactual) |
| <a id="rem-u1223"></a>Currency Wars I: Currency Warfare | Song Hongbing | Print page totals 366 | 17.26 | 17.26 | Vetoed (counterfactual) |
| <a id="complete-400-304"></a>Fight Oligarchy | Bernie Sanders | Amazon rating counts 297 | 22.06 | 17.06 | Poor fit |
| <a id="shelf-b13a6b9d6884"></a>The Vagabond’s Way | Rolf Potts | Reference-page counts 3 | 16.73 | 16.87 | Vetoed (counterfactual) |
| <a id="nov-49eae11e909d"></a>The Sword of Christ | Giles Corey | Print page totals 406 | 16.87 | 16.87 | Vetoed (counterfactual) |
| <a id="n082f24c5f9"></a>Tías and Primas | Prisca Dorcas Mojica Rodríguez | Amazon rating counts 153 | 21.53 | 16.53 | Poor fit |
| <a id="nd03e48d4f5"></a>American history series (four volumes, North America to 1918) | Isaac Asimov | Print page totals 1,054 | 16.31 | 16.31 | Poor fit |
| <a id="complete-218-18"></a>A Different Medicine: Postcolonial Healing in the Native American Church | Joseph D. Calabrese | Amazon rating counts 6 | 36.20 | 16.20 | Poor fit |
| <a id="rem-u1891"></a>The Governance of China | Xi Jinping | Print page totals 3,380 | 14.86 | 14.86 | Vetoed (counterfactual) |
| <a id="rem-u0957"></a>I Escaped from Auschwitz: The Story of a Man Whose Actions Led to the Largest Single Rescue of Jews in World War II | Rudolf Vrba, Robin Vrba, et al. | Amazon rating counts 1,621 | 14.69 | 14.69 | Poor fit |
| <a id="shelf-de99870c3fd5"></a>The Hye Ch’O Diary: Memoir of the Pilgrimage to the Five Regions of India | Hyecho | Print page totals 118 | 14.36 | 14.53 | Vetoed (counterfactual) |
| <a id="finish-607-29"></a>Biblical Nonsense: A Review of the Bible for Doubting Christians | Jason Long | Print page totals 202 | 14.30 | 14.49 | Vetoed (counterfactual) |
| <a id="q1053"></a>Travels in the Americas | Albert Camus | Reference-page counts 6 | 13.45 | 14.24 | Vetoed (counterfactual) |
| <a id="finish-270-0"></a>The Easy Way to Control Alcohol | Allen Carr | Print page totals 184 | 14.13 | 14.13 | Vetoed (counterfactual) |
| <a id="progress-0476"></a>Cairo | Ahdaf Soueif | Reference-page counts 8 | 13.41 | 14.07 | Poor fit |
| <a id="nov-db0da23b10de"></a>A Few Good Cardinals | Carl Vincent | Print page totals 321 | 13.39 | 13.39 | Vetoed (counterfactual) |
| <a id="shelf-6c86aa461fae"></a>My Life in Advertising | Claude Hopkins | Reference-page counts 0 | 12.06 | 12.06 | Poor fit |
| <a id="rem-u0208"></a>Choice Upanishads | Avula Parthasarathy | Print page totals 243 | 10.84 | 10.84 | Vetoed (counterfactual) |
| <a id="shelf-2ac3a5481966"></a>Suspiria De Profundis | Thomas De Quincey | Print page totals 220 | 10.74 | 10.74 | Vetoed (counterfactual) |
| <a id="progress-0281"></a>The Diary of John Evelyn Volumes 1 + 2 | John Evelyn | Print page totals 747 | 10.73 | 10.73 | Poor fit |
| <a id="q1121"></a>The Book of Enoch | Multiple ancient authors (1 Enoch assumed) | Amazon rating counts 1,365 | 10.58 | 10.58 | Vetoed (counterfactual) |
| <a id="shelf-eba05975e68b"></a>The Life of Samuel Johnson | James Boswell | Amazon rating counts 168 | 15.55 | 10.55 | Poor fit |
| <a id="shelf-9a62ccb82960"></a>Hollywood Rajah: The Life and Times of Louis B. Mayer | Bosley Crowther | Amazon rating counts 31 | 20.51 | 10.51 | Poor fit |
| <a id="g1061"></a>No Applause - Just Throw Money | Trav S.D. | Reference-page counts 10 | 9.72 | 10.33 | Poor fit |
| <a id="q1111"></a>Scar Tissue | Anthony Kiedis; Larry Sloman | Amazon rating counts 9,894 | 10.29 | 10.29 | Vetoed (counterfactual) |
| <a id="progress-0776"></a>Lincoln: Speeches and Writings 1859-1865 | Abraham Lincoln | Reference-page counts 32 | 8.02 | 10.25 | Poor fit |
| <a id="rem-u1322"></a>Flags of Our Fathers | James Bradley; Ron Powers | Amazon rating counts 2,121 | 10.06 | 10.06 | Vetoed (counterfactual) |
| <a id="rem-u1888"></a>Selected Works of Mao Tse-tung | Mao Zedong | Print page totals 2,132, Reference-page counts 300 | 7.00 | 9.82 | Vetoed (counterfactual) |
| <a id="g0820"></a>An Apology for the Builder | Nicholas Barbon | Reference-page counts 0 | 8.53 | 8.53 | Poor fit |
| <a id="g1074"></a>The Battle of Alcazar | E.W. Bovill | Amazon rating counts 1 | 28.17 | 8.17 | Poor fit |
| <a id="rem-u0193"></a>Mandukya Karika | Swami Gaudapada | Print page totals 361 | 8.02 | 8.02 | Vetoed (counterfactual) |
| <a id="shelf-01d8bcc29bb3"></a>Reflections on Violence | Georges Sorel | Reference-page counts 2 | 7.34 | 7.46 | Vetoed (counterfactual) |
| <a id="intake-0563"></a>Snapshots from Hell | Peter Robinson | Amazon rating counts 5 | 27.22 | 7.22 | Poor fit |
| <a id="intake-0474"></a>It's All About Time | John Furey | Amazon rating counts 1 | 25.92 | 5.92 | Poor fit |
| <a id="n956496c1ed"></a>Hitler's Interpreter | Paul Schmidt | Amazon rating counts 84 | 13.30 | 3.30 | Poor fit |
| <a id="rem-u1893"></a>Selected Works of Deng Xiaoping | Deng Xiaoping | Print page totals 1,207, Reference-page counts 86 | 1.49 | 2.91 | Vetoed (counterfactual) |
| <a id="complete-299-247"></a>Battleground: Fact &amp; Fantasy in Palestine | Shmuel Katz | Amazon rating counts 3 | 21.38 | 1.38 | Poor fit |
| <a id="progress-0735"></a>The Gangs of Chicago | Herbert Asbury | Reference-page counts 3 | 1.02 | 1.18 | Poor fit |
| <a id="intake-0442"></a>Epistle to the Galatians | Paul the Apostle | Print page totals 18 | 0.28 | 0.28 | Vetoed (counterfactual) |
| <a id="intake-0518"></a>Epistle of James | Traditionally James | Print page totals 18 | -0.51 | -0.51 | Vetoed (counterfactual) |
| <a id="shelf-0709cd248c9a"></a>The 38 Letters from J.D. Rockefeller to His Son | Unknown author; falsely or uncertainly attributed to John D. Rockefeller | Print page totals 208 | -0.67 | -0.67 | Vetoed (counterfactual) |
| <a id="complete-906-89"></a>The Egyptian Book of the Dead | Anonymous (ancient Egyptian funerary texts) | Reference-page counts 4 | -1.01 | -0.93 | Vetoed (counterfactual) |
| <a id="rem-u0784"></a>Book of Mormon Made Easier Box Set (with Chronological Map) | David Ridges | Amazon rating counts 27 | 9.04 | -0.96 | Vetoed (counterfactual) |
| <a id="shelf-90c58f70d882"></a>The Gospels: A New Translation | Anonymous ancient evangelists; Sarah Ruden, translator | Print page totals 416 | -2.08 | -2.08 | Vetoed (counterfactual) |
| <a id="q1135"></a>The Earth Chronicles | Zecharia Sitchin | Amazon rating counts 1,141 | -3.39 | -3.39 | Vetoed (counterfactual) |
| <a id="shelf-9cbb6786e1a0"></a>Conspiracy of the Rich | Robert T. Kiyosaki | Amazon rating counts 481, Print page totals 260 | 1.47 | -3.53 | Vetoed (counterfactual) |
| <a id="bg08c5dcec35"></a>The Farmer From Merna | Karl Schriftgiesser | Amazon rating counts 4 | 16.26 | -3.74 | Poor fit |
| <a id="shelf-c9e648250b3e"></a>The Secret History of the Mongols | Anonymous; Igor de Rachewiltz, translator | Print page totals 1,362, Reference-page counts 6 | -4.78 | -4.69 | Vetoed (counterfactual) |
| <a id="shelf-8ab4876511d7"></a>What Makes Us Human | GPT-3; Iain S. Thomas; Jasmine Wang | Print page totals 240 | -5.79 | -5.79 | Vetoed (counterfactual) |
| <a id="rem-u0257"></a>Feeling is the Secret | Neville Goddward | Print page totals 34 | -6.16 | -6.16 | Vetoed (counterfactual) |
| <a id="shelf-489e6dca3777"></a>Pillow book of Sei Shonagon | Sei Shōnagon | Amazon rating counts 83 | 3.50 | -6.50 | Vetoed (counterfactual) |
| <a id="complete-750-80"></a>Imagine No Superstition: The Power to Enjoy Life with No Guilt, No Shame, No Blame | Stephen Frederick Uhl | Amazon rating counts 7 | 13.02 | -6.98 | Vetoed (counterfactual) |
| <a id="shelf-1d5f5f0f91f1"></a>The Tao of George Carlin | Marcus Stuart-Vannini (compiler); George Carlin (quoted) | Amazon rating counts 52 | 1.68 | -8.32 | Vetoed (counterfactual) |
| <a id="q1125"></a>The Book of Invasions (Lebor Gabála Érenn) | Anonymous; R. A. S. Macalister, ed./trans. | Print page totals 1,672, Reference-page counts 243 | -13.43 | -10.52 | Poor fit |
| <a id="bg7200d9adb3"></a>The Essene Gospel of Peace | Edmond Bordeaux Szekely | Amazon rating counts 164 | -18.07 | -23.07 | Vetoed (counterfactual) |
| <a id="intake-0480"></a>Italy and Her Invaders | Thomas Hodgkin | Print page totals 4,817 | -23.79 | -23.79 | Poor fit |
| <a id="shelf-da3685410355"></a>The Yankee Tea-party Or, Boston in 1773 | Henry Clay Watson | Amazon rating counts 12, Print page totals 192 | -17.93 | -27.93 | Vetoed (counterfactual) |
