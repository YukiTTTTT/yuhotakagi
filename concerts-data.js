// 髙木優帆 公式サイト ― 公演データ
// 公演の追加は、このファイルの先頭（↓の最初）に1件分を足すだけです。
// 書き方： date=日付 / title=公演名（改行は \n）/ datetime=日時 / venue=会場
// lines=料金・お問い合わせなど表示したい行（そのまま表示されます）
// program=曲目（1曲1行。モーダルに表示されます。未定なら ["プログラム：未定"]）
// link=詳細リンク（なければ書かない）/ image=チラシ画像
const CONCERTS = [
{
  date: "2025/3/29",
  title: "藤森洸一×高木優帆\nCello×Cello Duo Concert",
  datetime: "2025/3/29(土) 13:30開演",
  venue: "代官山 Church Hall",
  lines: ["一般：3,500円 学生：2,000円", { label: "お問い合わせ・お申込み：", text: "koichi6230@gmail.com", href: "mailto:koichi6230@gmail.com" }],
  program: ["ドビュッシー：チェロソナタ", "スーク：バラードとセレナード", "グリエール：2本のチェロのための二重奏曲 より抜粋", "ピアッティ：2本のチェロとピアノのためのセレナーデ　他"],
  image: "images/daikan_concert.jpg", imageTitle: "藤森洸一×高木優帆 Cello×Cello Duo Concert", alt: "チェロデュオコンサート画像"
},
{
  date: "2025/4/18",
  title: "和田志織 ヴィオラ・リサイタル",
  datetime: "2025/4/18(金) 19:30開演",
  venue: "マリーコンツェルト",
  lines: ["一般：3,000円 学生：2,000円", { label: "お問い合わせ・お申込み：", text: "shioriwada.va@gmail.com", href: "mailto:shioriwada.va@gmail.com" }],
  program: ["J.S.バッハ：無伴奏チェロ組曲 第3番", "ヒンデミット：無伴奏ヴィオラソナタ 作品31-4", "ブラームス：ヴィオラソナタ 第2番", "ブラームス：クラリネット三重奏曲(ヴィオラ版) 他"],
  image: "images/wada_concert.jpg", imageTitle: "和田志織 ヴィオラ・リサイタル", alt: "ヴィオラリサイタル画像"
},
{
  date: "2025/5/6",
  title: "旧岩崎邸庭園 春のガーデンコンサート",
  datetime: "2025/5/6(火・祝) ①13:00開演／②15:00開演 (各回約20分)",
  venue: "旧岩崎邸庭園 洋館１階ベランダ(※雨天時は室内)",
  lines: ["料金：無料(入園料別途)"],
  program: ["プログラム：未定"],
  link: { url: "https://www.tokyo-park.or.jp/park/kyu-iwasaki-tei/news/2025/park_info_13.html", text: "公式サイト" },
  image: "images/iwasakitei_concert.jpg", imageTitle: "旧岩崎邸庭園 春のガーデンコンサート", alt: "カルテット・シュトゥルム画像"
},
{
  date: "2025/6/8",
  title: "Orchestra Est 第11回演奏会",
  datetime: "2025/6/8(日) 13:30開演",
  venue: "横浜みなとみらいホール 大ホール",
  lines: ["自由席：1,500円"],
  program: ["モーツァルト：交響曲第40番 ト短調 K.550", "ドヴォルザーク：チェロ協奏曲 ロ短調 Op.104*", "ブラームス：交響曲第4番 ホ短調 Op.98"],
  link: { url: "https://www.orchestra-est.jp/", text: "公式サイト" },
  image: "images/est_concert.jpg", imageTitle: "Orchestra Est 第11回演奏会", alt: "オーケストラコンサート画像"
},
{
  date: "2025/6/14",
  title: "サントリーホール チェンバーミュージック・ガーデン\nENJOY!室内楽アカデミー・フェロー演奏会 Ⅰ",
  datetime: "2025/6/14(土) 11:00開演",
  venue: "サントリーホール ブルーローズ",
  lines: ["指定席：1,500円 サイドビュー席：1,000円"],
  program: ["プログラム：未定"],
  link: { url: "https://www.suntory.co.jp/suntoryhall/schedule/detail/20250614_S_1.html", text: "公式サイト" },
  image: "images/cmg_concert.jpg", imageTitle: "ENJOY!室内楽アカデミー・フェロー演奏会 Ⅰ", alt: "室内楽コンサート画像"
},
{
  date: "2025/6/21",
  title: "サントリーホール チェンバーミュージック・ガーデン\nENJOY!室内楽アカデミー・フェロー演奏会 Ⅱ",
  datetime: "2025/6/21(土) 11:00開演",
  venue: "サントリーホール ブルーローズ",
  lines: ["指定席：1,500円 サイドビュー席：1,000円"],
  program: ["プログラム：未定"],
  link: { url: "https://www.suntory.co.jp/suntoryhall/schedule/detail/20250621_S_1.html", text: "公式サイト" },
  image: "images/cmg_concert.jpg", imageTitle: "ENJOY!室内楽アカデミー・フェロー演奏会 Ⅱ", alt: "室内楽コンサート画像"
},
{
  date: "2025/6/29",
  title: "日曜特別コンサート『弦楽四重奏』",
  datetime: "2025/6/29(日) 14:00開演",
  venue: "台東区立旧東京音楽学校奏楽堂",
  lines: ["指定席：800円"],
  program: ["F.シューベルト：弦楽四重奏曲 第12番 ハ短調 D703「断章」", "芥川 也寸志：弦楽四重奏曲", "R.シューマン：弦楽四重奏曲 第3番 イ長調 Op41-3"],
  link: { url: "https://www.taitogeibun.net/sougakudou/oshirase/news/3498/", text: "公式サイト" },
  image: "images/iwasakitei_concert.jpg", imageTitle: "日曜特別コンサート『弦楽四重奏』", alt: "室内楽コンサート画像"
},
{
  date: "2025/9/25",
  title: "BMW BELIEVES in Classical Music\nサントリーホール アカデミー\n弦楽四重奏コンサート",
  datetime: "2025/9/25(木) 19:00開演",
  venue: "BMWブランド・ストア『FREUDE by BMW』",
  lines: ["要予約：定員に達したため、受付は終了いたしました。"],
  program: ["モーツァルト：弦楽四重奏曲 第14番 ト長調 K.387 『春』", "ベートーヴェン：弦楽四重奏曲 第5番 イ長調 Op.18-5より 第1楽章、第3楽章", "ドビュッシー：弦楽四重奏曲 ト短調 作品10"],
  link: { url: "https://www.bmw.co.jp/ja/campaign/2025/bmw_believes_in_classical_music.html", text: "公式サイト" },
  image: "images/BMW_concert.jpg", imageTitle: "BMW BELIEVES in Classical Music", alt: "カルテット・シュトゥルム画像"
},
{
  date: "2025/10/19",
  title: "第5回チェロ奏者と楽しむプレイ・イン",
  datetime: "2025/10/19(日) 13:00開演",
  venue: "スペース 167",
  lines: ["料金：先着順 ※参加費や応募方法の詳細は公式サイト参照"],
  program: ["プログラム：未定"],
  link: { url: "https://apa-music.org/event/index.html", text: "公式サイト" },
  image: "images/apacello_concert.jpg", imageTitle: "apa", alt: "apa画像"
},
{
  date: "2025/10/31",
  title: "とやま室内楽フェスティバル\nミニコンサート",
  datetime: "2025/10/31(金) 18:00開演",
  venue: "ピアット スズキ チンクエ",
  lines: ["料金：無料 ※要事前申込(公式サイト参照)"],
  program: ["高木優帆はカルテット・シュトゥルムに出演いたします。"],
  link: { url: "https://www.chambermusic-toyama.jp/pdf/2025/2025.pdf", text: "公式パンフレット" },
  image: "images/toyama_concert.jpg", imageTitle: "カルテット・シュトゥルム画像", alt: "カルテット・シュトゥルム画像"
},
{
  date: "2025/11/3",
  title: "とやま室内楽フェスティバル\nネクストステージコンサート",
  datetime: "2025/11/3(月・祝) 14:00開演",
  venue: "新川文化ホール 小ホール",
  lines: ["料金：無料"],
  program: ["高木優帆はカルテット・シュトゥルムに出演いたします。"],
  link: { url: "https://www.chambermusic-toyama.jp/pdf/2025/2025.pdf", text: "公式パンフレット" },
  image: "images/toyama_concert.jpg", imageTitle: "カルテット・シュトゥルム", alt: "カルテット・シュトゥルム画像"
},
{
  date: "2025/11/16",
  title: "ピアノ三重奏 名曲選 vol.2",
  datetime: "2025/11/16(日) 14:00開演",
  venue: "ALTO SALON(アルトサロン)",
  lines: ["料金：一般：3,000円 学生：1,000円"],
  program: ["ブラームス：ピアノ三重奏曲 第1番 ロ長調 作品8", "メンデルスゾーン：ピアノ三重奏曲 第2番 ハ短調 作品66"],
  link: { url: "https://cosmos-ep.com/event/20251116-2", text: "公式サイト" },
  image: "images/alto_concert.jpg", imageTitle: "トリオ・アンダンティーノ", alt: "トリオ・アンダンティーノ画像"
},
{
  date: "2025/12/30",
  title: "石田組 年末感謝祭2025",
  datetime: "2025/12/30(火) 14:00開演",
  venue: "横浜みなとみらいホール 大ホール",
  lines: ["料金：S席：6,500円 A席：3,500円 大学生：3,000円 高校生以下：2,000円 他"],
  program: ["プログラム：未定"],
  link: { url: "https://yokohama-minatomiraihall.jp/concert/archive/recommend/2025/12/4098.html", text: "公式サイト" },
  image: "images/ishidagumi_concert.jpg", imageTitle: "石田組", alt: "石田組画像"
},
{
  date: "2025/12/31",
  title: "石田組 年末感謝祭2025",
  datetime: "2025/12/31(水) 14:00開演",
  venue: "横浜みなとみらいホール 大ホール",
  lines: ["料金：S席：6,500円 A席：3,500円 大学生：3,000円 高校生以下：2,000円 他"],
  program: ["プログラム：未定"],
  link: { url: "https://yokohama-minatomiraihall.jp/concert/archive/recommend/2025/12/4099.html", text: "公式サイト" },
  image: "images/ishidagumi_concert.jpg", imageTitle: "石田組", alt: "石田組画像"
},
{
  date: "2026/5/3",
  title: "《ラ・フォル・ジュルネ TOKYO 2026》\nぴあクラシック～poco a poco～×OTTAVA\nスペシャルステージ",
  datetime: "2026/5/3(日・祝) 17:50開演",
  venue: "東京国際フォーラム ホールE",
  lines: ["無料(※ラ・フォル・ジュルネ期間中の有料公演のチケットもしくはチケットの半券をお持ちください)"],
  program: ["高木優帆はカルテット・シュトゥルムに出演いたします。"],
  link: { url: "https://fan.pia.jp/piaclafan/news/detail/507/", text: "公式サイト" },
  image: "images/lfj_concert.jpg", imageTitle: "カルテット・シュトゥルム", alt: "カルテット・シュトゥルム"
},
{
  date: "2026/5/9",
  title: "神奈川フィルハーモニー管弦楽団による弦楽四重奏",
  datetime: "2026/5/9(土) 13:00開演",
  venue: "海老名市文化会館 大ホール",
  lines: ["自由席：一般 2,000円 / 中高生 無料"],
  program: ["愛の挨拶", "ツバメ", "川の流れのように", "シューマン：ピアノ五重奏曲　ほか"],
  link: { url: "https://www.ebina-bunka.jp/event/44784/", text: "公式サイト" },
  image: "images/soloptimist2_concert.jpg", imageTitle: "神奈川フィルハーモニー管弦楽団による弦楽四重奏", alt: "神奈川フィルハーモニー管弦楽団による弦楽四重奏"
},
{
  date: "2026/5/31",
  title: "神奈川フィルメンバーによる楽しく学べるコンサートvol.3",
  datetime: "2026/5/31(日) 14:00開演",
  venue: "横浜市緑区民文化センター みどりアートパーク ホール",
  lines: ["料金：一般：2,000円 高校生以下：1,500円(当日は、各席種+500円)"],
  program: ["パッフェルベル：カノン", "J.S.バッハ：音楽の捧げ物", "シューベルト：弦楽三重奏 他"],
  link: { url: "https://midori-artpark.jp/schedule/20260531_kanaphil/", text: "公式サイト" },
  image: "images/midori_concert.jpg", imageTitle: "神奈川フィルメンバーによる楽しく学べるコンサート", alt: "神奈川フィルメンバーによる楽しく学べるコンサート画像"
},
{
  date: "2026/6/6",
  title: "＜サントリーホール開館40周年記念＞\nサントリーホール チェンバーミュージック・ガーデン2026\nENJOY! 室内楽アカデミー・フェロー演奏会 Ⅰ",
  datetime: "2026/6/6(土) 11:00開演",
  venue: "サントリーホール",
  lines: ["料金：指定：2,000円 サイドビュー：1,500円 ペア：3,000 円(指定×2枚)"],
  program: ["高木優帆はカルテット・シュトゥルムに出演いたします。"],
  link: { url: "https://www.suntory.co.jp/suntoryhall/articles/detail/136050.html", text: "公式サイト" },
  image: "images/cmg2026_concert.jpg", imageTitle: "ENJOY! 室内楽アカデミー・フェロー演奏会", alt: "ENJOY! 室内楽アカデミー・フェロー演奏会画像"
},
{
  date: "2026/6/13",
  title: "＜サントリーホール開館40周年記念＞\nサントリーホール チェンバーミュージック・ガーデン2026\nENJOY! 室内楽アカデミー・フェロー演奏会 Ⅱ",
  datetime: "2026/6/13(土) 11:00開演",
  venue: "サントリーホール",
  lines: ["料金：指定：2,000円 サイドビュー：1,500円 ペア：3,000 円(指定×2枚)"],
  program: ["高木優帆はカルテット・シュトゥルムに出演いたします。"],
  link: { url: "https://www.suntory.co.jp/suntoryhall/articles/detail/136050.html", text: "公式サイト" },
  image: "images/cmg2026_concert.jpg", imageTitle: "ENJOY! 室内楽アカデミー・フェロー演奏会", alt: "ENJOY! 室内楽アカデミー・フェロー演奏会画像"
},
{
  date: "2026/8/19",
  title: "葵トリオ 室内楽マスタークラス",
  datetime: "2026/8/19(水) 13:00開演",
  venue: "住友生命いずみホール",
  lines: ["料金：一般：1,000円 ※予定枚数終了"],
  program: ["シューベルト：ピアノ三重奏曲 第2番より"],
  link: { url: "https://www.izumihall.jp/schedule/20260817", text: "公式サイト" },
  image: "images/aoi_concert.jpg", imageTitle: "葵トリオ 室内楽リサイタル", alt: "葵トリオ 室内楽リサイタル"
},
{
  date: "2026/9/23",
  title: "髙木凜々子ヴァイオリンリサイタル\nwith 神奈川フィルストリングス",
  datetime: "2026/9/23(水) 14:00開演",
  venue: "関内ホール 大ホール",
  lines: ["料金：一般：3,000円 学生券(高校生以下)：1,500円"],
  program: ["W.A.モーツァルト：ディヴェルティメント ニ長調 K.136(125a)", "J.パッヘルベル：カノン", "横浜にゆかりのある作曲家 中田喜直メドレー　ほか"],
  link: { url: "https://www.kannaihall.jp/detals/002835.php", text: "公式サイト" },
  image: "images/knnnai40anv_concert.jpg", imageTitle: "髙木凜々子ヴァイオリンリサイタル", alt: "髙木凜々子ヴァイオリンリサイタル"
},
{
  date: "2026/10/23",
  title: "神奈川フィルハーモニー管弦楽団\n弦楽四重奏\nまちなかコンサート",
  datetime: "2026/10/23(金) ①16:30開演 ②18:30開演",
  venue: "NOBORITO ROOF PARK CAFÉ＆BAR(登戸つくりと公園内)",
  lines: ["料金：1ドリンク制(小学生除く)"],
  program: ["シング・シング・シング", "Let it be　ほか"],
  link: { url: "https://www.facebook.com/picnictown/posts/%E7%99%BB%E6%88%B8%E3%81%AE%E3%81%BE%E3%81%A1%E3%81%AA%E3%81%8B%E3%81%AB%E7%B4%A0%E6%95%B5%E3%81%AA%E9%9F%B3%E6%A5%BD%E3%81%8C%E9%9F%BF%E3%81%8D%E3%81%BE%E3%81%9910%E6%9C%8823%E6%97%A5%E9%87%91%E3%81%8B%E3%82%8F%E3%81%95%E3%81%8D%E3%82%B8%E3%83%A3%E3%82%BA2026%E3%81%AE%E3%81%BE%E3%81%A1%E3%81%AA%E3%81%8B%E3%82%B3%E3%83%B3%E3%82%B5%E3%83%BC%E3%83%88%E3%81%8C%E9%96%8B%E5%82%AC%E3%81%95%E3%82%8C%E3%81%BE%E3%81%99%E4%BB%8A%E5%9B%9E%E7%99%BB%E5%A0%B4%E3%81%99%E3%82%8B%E3%81%AE%E3%81%AF%E7%A5%9E%E5%A5%88%E5%B7%9D%E3%83%95%E3%82%A3%E3%83%AB%E3%83%8F%E3%83%BC%E3%83%A2%E3%83%8B%E3%83%BC%E7%AE%A1%E5%BC%A6%E6%A5%BD%E5%9B%A3%E3%81%AE%E3%83%A1%E3%83%B3%E3%83%90/1560309406138349/", text: "公式サイト" },
  image: "images/kawasakijazz2026_concert.jpg", imageTitle: "かわさきジャズ2026", alt: "かわさきジャズ2026"
},
{
  date: "2026/12/12",
  title: "オルケストラ・クラシカ\n第17回定期演奏会",
  datetime: "2026/12/12(土) 14:00開演",
  venue: "第一生命ホール",
  lines: ["料金：全席自由 2,000円"],
  program: ["メンデルスゾーン：序曲「真夏の夜の夢」", "シュトラウス：ホルン協奏曲第2番", "メンデルスゾーン：交響曲第3番「スコットランド」"],
  link: { url: "https://orchestra-classica.com/%e7%ac%ac17%e5%9b%9e%e5%ae%9a%e6%9c%9f%e6%bc%94%e5%a5%8f%e4%bc%9a.html", text: "公式サイト" },
  image: "images/cllasica2026_concert.jpg", imageTitle: "オルケストラ・クラシカ", alt: "オルケストラ・クラシカ"
},
{
  date: "2026/12/13",
  title: "おやこで楽しむクラシック\n弦楽四重奏の調べ",
  datetime: "2026/12/13(日) 14:00開演",
  venue: "エポックなかはら ホール(川崎市総合福祉センター)",
  lines: ["料金：3歳～小学生：1,000円、中高生：2,000円、おとな：3,500円", "お問い合わせ：090-2330-8399"],
  program: ["ブラームス：ハンガリー舞曲第5番", "ピアソラ：リベルタンゴ", "葉加瀬太郎：情熱大陸　他"],
  image: "images/oyako_concert.jpg", imageTitle: "おやこでたのしむ", alt: "おやこでたのしむ"
},
{
  date: "2026/12/27",
  title: "石田組 コンサートツアー2026 石巻",
  datetime: "2026/12/27(日) 14:00開演",
  venue: "マルホンまきあーとテラス(石巻市芸術文化センター) 大ホール",
  lines: ["料金：S席：6,900円 A席：5,900円 ※S/A席ともにU17席あり"],
  program: ["ラヴェル(松岡あさひ編曲)：亡き王女のためのパヴァーヌ", "レッド・ツェッペリン(松岡あさひ編曲)：天国への階段", "ホルスト：セントポール組曲op.29-2　ほか"],
  link: { url: "https://www.kyodo-tohoku.com/artist/1273/", text: "公式サイト" },
  image: "images/ishidagumiishinomaki_concert.jpg", imageTitle: "石田組 コンサートツアー2026", alt: "石田組 コンサートツアー2026"
},
{
  date: "2027/3/7",
  title: "テネラメンテフィルハーモニー管弦楽団\n第13回定期演奏会",
  datetime: "2027/3/7(日) 13:30開演",
  venue: "所沢市民文化センターミューズ アークホール",
  lines: ["料金：入場無料(自由席)",{ label: "チケット：", text: "LivePocket", href: "https://livepocket.jp/e/tenephil13" }],
  program: ["ボロディン：韃靼人の踊り", "ドヴォルザーク：チェロ協奏曲（ソリスト：髙木優帆）", "ラフマニノフ：交響的舞曲"],
  link: { url: "https://tenephil.jp/concert.html", text: "公式サイト" },
  image: "images/tenephil2026.jpg", imageTitle: "テネフィル2026", alt: "テネフィル2026"
},
];
