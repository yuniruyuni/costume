export type Costume = {
  id: string;
  name: string;
  thumbnail: string;
  image: string;
  author: string;
  booth: string;
  comment: string;
  vrchat_only: boolean;
};

export const rawCostumes: Omit<Costume, "thumbnail" | "image">[] = [
  {
    id: "yukichan",
    name: "ユキちゃん",
    author: "Honeycrisp",
    booth: "https://booth.pm/ja/items/2198694",
    comment:
      "アバターのお顔で許可いただいてお借りしているのはHoneycrisp様のユキちゃんです！いつもやってる「にぱ〜✨️」とかは実はユキちゃん界隈の文化だったりします。とてもかわいいのです。",
    vrchat_only: false,
  },
  {
    id: "manuka",
    name: "マヌカ",
    author: "©ジンゴ",
    booth: "https://booth.pm/ja/items/5058077",
    comment:
      "アバターのお体でお借りしているのはジンゴさんのマヌカちゃんです。ユキちゃんだと着ることができるお洋服が余りにもすくないので、自分のイメージする体のアバターさんで、対応しているお洋服が多くて、かつ他のデータを改変するための利用や配信利用が許可されているアバターさん……という条件で調べさせていただいて使わせていただいています。直接使ってもかわいいのでオススメのアバターだったり✨️ただ裸をここで紹介するわけにもいかないので、「こだわりスクール水着( https://yukikurosaki.booth.pm/items/3784030 )」を写真ではお借りして着ています。",
    vrchat_only: false,
  },
  {
    id: "alice_in_dream_garden",
    name: "花園の夢のアリス",
    author: "夢幻のアリス",
    booth: "https://vrc-dream-alice.booth.pm/items/7999735",
    comment:
      "ちょっと色々考えてアバターをアリス風に寄せていきたいなーということでアリス風のアバター衣装を探してみたらありえないほど可愛くて素敵だった衣装です✨️しばらくはこれがデフォルト衣装になるかも。",
    vrchat_only: false,
  },
  {
    id: "dreamy_step",
    name: "Dreamy Step",
    author: "寺井カントリー",
    booth: "https://booth.pm/ja/items/5420885",
    comment: "いつも標準で使っているお洋服。メガネバージョンとかもあります。",
    vrchat_only: false,
  },
  {
    id: "mr_damian",
    name: "絶対に髪を毟るシマエナガ",
    author: "ぽた屋",
    booth: "https://booth.pm/ja/items/5745851",
    comment:
      "いつも頭の上に乗っている「みすたーだみあん」のお借りしているアバターは、ぽた屋様の「絶対に髪を毟るシマエナガ」というアバター衣装(?)です。楽しそうにたまに私の髪を毟ってきます。ぐぐぐ……。",
    vrchat_only: false,
  },
  {
    id: "kannagi_sakura",
    name: "巫桜",
    author: "asapidock",
    booth: "https://booth.pm/ja/items/5646504",
    comment:
      "「かんなぎざくら」と読むらしい。FF10配信でこういう感じの和服がほしい！っていうのを探したら見つかったまさにいい感じの巫女服。それだけじゃなくて質も良くて気に入ってます。",
    vrchat_only: false,
  },
  {
    id: "ms03",
    name: "星宮仕えの天使さん",
    author: "みさくらやさん",
    booth: "https://booth.pm/ja/items/5054313",
    comment:
      "「宇宙におわす女神様に仕える天使をイメージした衣装」らしいです。かわいい！",
    vrchat_only: false,
  },
  {
    id: "ms02_a",
    name: "星術科制服",
    author: "みさくらやさん",
    booth: "https://booth.pm/ja/items/4702665",
    comment:
      "しばしばMicrosoft Flight Simulatorで飛行機を飛ばすときにお借りしているお洋服。機長っぽくない？",
    vrchat_only: false,
  },
  /*
  {
    id: "ms02_b",
    name: "星術科礼装",
    author: "みさくらやさん",
    booth: "https://booth.pm/ja/items/4702665",
    comment: "",
    vrchat_only: false,
  },
  */
  {
    id: "ms01_white",
    name: "跋星の白装v2",
    author: "みさくらやさん",
    booth: "https://booth.pm/ja/items/3622367",
    comment:
      "コートの星がとーてもかわいいです✨️で、でも私にはお洋服の名前の読み方がわからない...なんて読むんだろう＠＠；",
    vrchat_only: false,
  },
  {
    id: "ms01_blue",
    name: "天溢の蒼衣v2",
    author: "みさくらやさん",
    booth: "https://booth.pm/ja/items/3622367",
    comment:
      "これもとってもかわいいです〜✨️アイドル感ある。ただやっぱり私にはお洋服の名前の読み方がわからない...なんて読むんだろう＠＠；",
    vrchat_only: false,
  },
  {
    id: "keita_maruyama_kimono_2023",
    name: "KEITAMARUYAMA3D着物2023",
    author: "©️KEITAMARUYAMA",
    booth: "https://booth.pm/ja/items/5378258",
    comment: "KEITA MARUYAMAさんの2023年の着物！質感のよく出来た和服です〜✨️",
    vrchat_only: false,
  },
  {
    id: "lily_bell_reorder",
    name: "Lily Bell - ReOrder",
    author: "©Sweet Serenade",
    booth: "https://booth.pm/ja/items/5691110",
    comment: "とても布の表現のできが良いかわいいメイドさんです✨️",
    vrchat_only: false,
  },
  {
    id: "non_transformed",
    name: "Prelude",
    author: "©Sweet Serenade",
    booth: "https://booth.pm/ja/items/5134409",
    comment: "変身ギミックのついているお洋服です✨️️高校生とかそんなイメージ。",
    vrchat_only: false,
  },
  {
    id: "transformed",
    name: "Prelude(Transformed)",
    author: "©Sweet Serenade",
    booth: "https://booth.pm/ja/items/5134409",
    comment:
      "Preludeの変身ギミックをONにした状態です✨️アイドル衣装っぽくなる。",
    vrchat_only: false,
  },
  {
    id: "little_queen",
    name: "LittleQueen",
    author: "choco*shop",
    booth: "https://booth.pm/ja/items/6178156",
    comment: "質感の素敵な衣装です～。",
    vrchat_only: false,
  },
  {
    id: "night_in_yoshiwara",
    name: "ナイト・イン・ヨシワラ",
    author: "©Vagrant",
    booth: "https://booth.pm/ja/items/5359699",
    comment:
      "とてもセクシーなアバター衣装です✨️Twitchの配信ガイドライン的に厳しいので規制のゆるいVRC以外だと色々制約があるかも。",
    vrchat_only: false,
  },
  {
    id: "sailor_loli_re",
    name: "Re:セーラーロリ",
    author: "かぷちや",
    booth: "https://booth.pm/ja/items/4871296",
    comment:
      "かぷちやさんの素敵衣装〜。透明感がいい感じ✨️カーディガンがついてるのでVRCではつけたり外したりできます🌟",
    vrchat_only: false,
  },
  {
    id: "secret_garden",
    name: "SecretGarden",
    author: "©ottotto/POTATOTO",
    booth: "https://booth.pm/ja/items/6169513",
    comment:
      "頭の花冠が素敵なお花って感じのシークレットガーデン。杖とか持てば魔法使い感があるかも",
    vrchat_only: false,
  },
  {
    id: "snow_bell",
    name: "スノーベル",
    author: "Radiant-Iseo",
    booth: "https://booth.pm/ja/items/6370137",
    comment: "サンタガール感もちょっとあるスノーベル。冬にピッタリ🌟",
    vrchat_only: false,
  },
  {
    id: "snow_spirit",
    name: "Snow Spirit / スノウスピリット",
    author: "©Riisya Sweets",
    booth: "https://booth.pm/ja/items/6403595",
    comment:
      "クリスマスモチーフなスノウスピリット。とても可愛くクリスマス配信なんかで大活躍🌟",
    vrchat_only: false,
  },
  {
    id: "oneisan_code",
    name: "お姉さんコーデ",
    author: "北極狐",
    booth: "https://booth.pm/ja/items/6274337",
    comment: "おねーさんだぞ✨️",
    vrchat_only: false,
  },
  {
    id: "lucca_style",
    name: "ルッカ風",
    author: "cherry neru",
    booth: "https://booth.pm/ja/items/5628717",
    comment:
      "クロノ・トリガー配信で使っているお洋服。この衣装は上記以外にも複数の衣装の組み合わせで実現しています。スカーフ部分はReさいくるしょっぷさまのRe-scarf-, ヘルメットは部屋の四隅さまのOPSCORE, バッグは天江製作所さまのウエストバッグを使用させていただきました。",
    vrchat_only: false,
  },
  {
    id: "furisode_set",
    name: "振袖セット",
    author: "hajimata雑貨店",
    booth: "https://booth.pm/ja/items/6428475",
    comment: "「あけましておめでとうございます」的な雰囲気でいきたいときに✨️",
    vrchat_only: false,
  },
  {
    id: "star_dream",
    name: "星清 -StarDream-",
    author: "もやししなしな",
    booth: "https://moyashichan.booth.pm/items/6330532",
    comment:
      "RTA in VRChatの第一回に倫葉さんの0Exitの解説役で参加したときに、同じく参加者(タイムコマンドー走者)だった「もやしちゃん」さんが作って同日ランの後に宣伝していた服！ついその場で購入してしまった✨️ デザインがよくてかわいい✨️",
    vrchat_only: false,
  },
  {
    id: "idol_magica",
    name: "Idol Magica",
    author: "ANMNMM",
    booth: "https://booth.pm/ja/items/5068751",
    comment:
      "アイドルっぽくかつ魔法使いっぽい見た目のかわいいアバター衣装✨️ 魔法学園で活動するアイドルのステージ衣装兼制服をイメージして作られたとのことです。魔法使いっぽいことするときに使ってます。",
    vrchat_only: false,
  },
  {
    id: "robe_of_wandering_magus",
    name: "旅魔術師のローブ",
    author: "@SetsumeWorks",
    booth: "https://booth.pm/ja/items/5022628",
    comment:
      "旅魔術師のローブという名前のアバター衣装なのですが、Final Fantasy 3の初見プレイを遊ぶときに白魔道士っぽくローブ着たいなあと思って着始めました。ちなみにFinal Fantasy 3ではそのあと「導師」がそのままこういう猫耳ローブだということがわかるという展開に……。∑('-';;;) ローブの中の服はANMNMM様のIdol Magicaを着ています。",
    vrchat_only: false,
  },
  {
    id: "race_queen",
    name: "レースクイーン",
    author: "SENITI_STORE",
    booth: "https://booth.pm/ja/items/5333989",
    comment:
      "レースクイーンの衣装です。RTAでタイムを削り合うのが好きなわけなので、レースゲームとか実は結構楽しめるんじゃないの？？って思ったんで1つ遊んでみようということで、首都高バトルを遊ぶことにしたんですけど、そのゲームに似合うような衣装を探していたらこれを見つけてしまいました。クールで格好よくてセクシーでって感じのイメージで素敵です〜✨",
    vrchat_only: false,
  },
  {
    id: "gladioroar",
    name: "Gladioroar-グラジオロア",
    author: "むむしょっぷ",
    booth: "https://booth.pm/ja/items/5823815",
    comment:
      "複数のレースゲームをやるのにいろいろな衣装がほしいなーっていうのと、レースクイーンな「傘」がほしいなーって思って買った衣装です〜✨️ 買ってみたら車っぽい質感のスカートなどかわいい要素満載✨️これもお気に入りです✨️でも私がポンコツで、ぐらじおろあ、という読み方がなかなか読めない。。。！",
    vrchat_only: false,
  },
  {
    id: "nurse_maid",
    name: "ナースメイド服",
    author: "ちょり*",
    booth: "https://booth.pm/ja/items/5081520",
    comment:
      "ナースなメイドさんなお洋服です〜！かわいい！テイルズオブファンタジアの配信のためにミントさんっぽい「ナース服だけどナース以外の成分入ってる服」探してたときに見つけて一目惚れしちゃいました🌟",
    vrchat_only: false,
  },
  {
    id: "furifu_yukata",
    name: "ふりふの浴衣",
    author: "BLUESTELLA",
    booth: "https://bluestella1127.booth.pm/items/5901869",
    comment:
      "とても素敵な感じのシンプルな浴衣です〜。夏のVRC配信コラボをしようみたいな話があってそのためにboothで見つけて事前準備〜！楽しみです🌟 衣装の説明としては「株式会社三松さんの大人気ブランド『ふりふ』の浴衣タイアップ衣装」とのことで、実際可愛いから謎の納得感。",
    vrchat_only: false,
  },
  {
    id: "otome_yukata",
    name: "おとめ浴衣",
    author: "てんぱすおおもり",
    booth: "https://tempasta.booth.pm/items/7265006",
    comment:
      "もっと乙女チックでガーリーな浴衣です🌟 夏のVRC配信コラボをしようみたいな話があってそのためにboothで見つけて事前準備〜！こっちは直前までコラボ相手のふわわちゃんに隠しておいて当日驚かせる作戦なので当日が楽しみです🌟",
    vrchat_only: false,
  },
  {
    id: "my_sunny_femme",
    name: "My Sunny - マイ サニー",
    author: "R&Coco.",
    booth: "https://r-coco.booth.pm/items/7031603",
    comment: "夏です〜！！かわいいしなんとなく涼しそう！浮き輪付き……！",
    vrchat_only: true,
  },
  {
    id: "sugar_pop",
    name: "Sugar Pop",
    author: "ZZ",
    booth: "https://zz-shop.booth.pm/items/7199289",
    comment: "おいしそうなアイスクリーム！にぱ〜〜！！って食べちゃいます🌟",
    vrchat_only: false,
  },
  {
    id: "tsukikonome",
    name: "月狐の眼",
    author: "輪廻東京",
    booth: "https://rinnetokyo.booth.pm/items/7192364",
    comment: "すこしセクシーで素敵なお狐様になれるコスチュームです🌟",
    vrchat_only: false,
  },
  {
    id: "lil_mero_kiss",
    name: "りるめろきっす",
    author: "白猫通りのナギ亭",
    booth: "https://naginagistore.booth.pm/items/6857681",
    comment: "リボンとレースがたっぷりのワンピース！かわいい！",
    vrchat_only: false,
  },
  {
    id: "prima_stella_summer",
    name: "️PrimaStella☆Summer",
    author: "澪の魔法屋(https://miomio30.booth.pm/)",
    booth: "https://miomio30.booth.pm/items/7238149",
    comment:
      "ビキニ＆スカートな水着です〜！とっても大きなリボンと、VRCではシェーダで動く波模様が素敵🌟",
    vrchat_only: false,
  },
  {
    id: "lolipop_bikini",
    name: "Lolipop Bikini",
    author: "Neon Maru",
    booth: "https://neonmaru.booth.pm/items/5875188",
    comment:
      "ビキニな水着です〜！シンプルにかわいいです🌟Twitchの配信の規約などの都合で、水着は一般に配信でお着替えのご要望NGです。VRC配信で水辺に行くときにたまに着てるので見に来てね🌟",
    vrchat_only: false,
  },
  {
    id: "miina_costume",
    name: "Miina Costume",
    author: "sono",
    booth: "https://sonovr.booth.pm/items/3454326",
    comment:
      "アイドル衣装な感じの衣装です🌟春霞みぃなさんという別のVTuberさんの衣装らしいのですが、配信で利用してもOKみたいなライセンスで公開されており使用させていただいています。",
    vrchat_only: false,
  },
  {
    id: "bergblumchen",
    name: "Bergblümchen",
    author: "もやししなしな",
    booth: "https://moyashichan.booth.pm/items/7617689",
    comment: "もやしさんのアバター衣装第二弾！とってもかわいい民族衣装✨️",
    vrchat_only: false,
  },
  {
    id: "hunter",
    name: "狩人の装束（オオカミ） / Hunter's outfit (Wolf)",
    author: "META TALIER",
    booth: "https://metatelier.booth.pm/items/4669916",
    comment:
      "狩人な感じのアバター衣装...! オクトパストラベラーでハンイットさん主人公に選んだときにいい感じのハンター衣装ないかなーって探して検索にひっかかりに一発で「これ！いい！！」ってなりました✨️",
    vrchat_only: false,
  },
  {
    id: "lilie",
    name: "Lilie(リリエ)",
    author: "こここや",
    booth: "https://kokokoya.booth.pm/items/2908525",
    comment:
      "錬金術師なVRCアバターのリリエちゃんから衣装をお借りしました！つまり本来はアバター衣装というわけじゃなくてアバターそのものなのですが、他のアバターの改変に利用してもよいという規約になっていたので、アトリエシリーズを遊ぶ時にすごくぴったりでどうしてもお借りしたく……！ 衣装だけじゃなくてアバター自体も非常にクオリティが高いのでおすすめできるかも。",
    vrchat_only: false,
  },
  {
    id: "eto01",
    name: "干支衣-辰-",
    author: "御桜",
    booth: "https://booth.pm/ja/items/5396008",
    comment:
      "辰の干支モチーフな衣装です〜。天女さんっぽい感じでかわよい〜。キラキラ半透明の羽衣が素敵です〜✨️前から買ってたんだけど配信で使う上でこの半透明が使えなかったのをwarudoに移行したことで使えるようになったので改めてアタッチしてみた次第。",
    vrchat_only: false,
  },
  {
    id: "ms06",
    name: "雲住まいの童話天使",
    author: "みさくらやさん",
    booth: "https://booth.pm/ja/items/8201877",
    comment:
      "ふわふわでかわいい衣装です〜。雲の中に住むってどんな感じだろう・・・？水滴がめっちゃつきそう……。",
    vrchat_only: false,
  },
  {
    id: "ms04",
    name: "星典院の司書天使",
    author: "みさくらやさん",
    booth: "https://booth.pm/ja/items/5608879",
    comment: "司書さんモチーフなかわいい丸メガネのついてる衣装です〜。",
    vrchat_only: false,
  },
  {
    id: "tenryurakudo",
    name: "天竜楽土",
    author: "もちづき",
    booth: "https://booth.pm/ja/items/5295702",
    comment:
      "天女さんみたいな素敵な衣装です〜。将棋を指すのにこの辺の衣装がほしいなーって思って探して見つけたのですが結構お気に入り。",
    vrchat_only: false,
  },
  {
    id: "summer_nostalgic",
    name: "SummerNostalgic",
    author: "OKITUNELAND",
    booth: "https://booth.pm/ja/items/7527588",
    comment:
      "狐なモチーフの和ドレスみたいな感じの衣装です〜。これも将棋を指すのにこの辺の衣装がほしいなーって思って探して見つけてかわいいなーと衝動買い……。",
    vrchat_only: false,
  },
  {
    id: "lignis",
    name: "Lignis",
    author: "©新しめのフォルダ",
    booth: "https://booth.pm/ja/items/8182803",
    comment:
      "かわいいのでつい衝動買いしてしまった衣装。普段使いしてるDreamyStepとちょっと被っちゃったかもだけどかわいいのでよし✨️",
    vrchat_only: false,
  },
  {
    id: "mary_dress",
    name: "Mary Dress",
    author: "©#ぬんぬん製作所",
    booth: "https://booth.pm/ja/items/3984753",
    comment:
      "素敵なふりふりドレスです！ふりふりドレス！ロマサガ３でモニカを主人公に選択した関係でドレスをアタッチしようと思った時に使い始めた衣装その１です。",
    vrchat_only: false,
  },
  {
    id: "udress",
    name: "U dress",
    author: "めいこ",
    booth: "https://booth.pm/ja/items/6206426",
    comment:
      "これまた素敵なふりふりドレスです！シルエットが素敵です✨️ Mary Dressと同様にロマサガ３でモニカを主人公に選択した関係でドレスをアタッチしようと思った時に使い始めた衣装なのですが、どちらも素敵なのでどっちにしようか悩んだ結果両方きてしまった……！という",
    vrchat_only: false,
  },
  {
    id: "new_office_bunny_girl",
    name: "NEW Office bunny girl",
    author: "ROSI atelier",
    booth: "https://booth.pm/ja/items/7364633",
    comment:
      "8月10日バニーの日ということ探して着てみたバニーガールなお洋服です〜！ふともものあたりがだいぶせくしー・・・",
    vrchat_only: false,
  },
  {
    id: "fanyue",
    name: "Fanyue",
    author: "MELTY:Ri",
    booth: "https://booth.pm/ja/items/8646781",
    comment:
      "中華風の飾りと月のモチーフがかわいい衣装です。ロマサガ３の配信で使わせていただこうと思ってサラちゃんテーマになるように、アイボリーの上衣と金色の袖、若草色のスカートに色を変えて着ています。",
    vrchat_only: false,
  },
  {
    id: "pure_lily_dress",
    name: "ピュアリリィワンピース -PureLilyDress-",
    author: "白猫通りのナギ亭",
    booth: "https://booth.pm/ja/items/8424325",
    comment:
      "裾に向かって少しずつピンクが濃くなる、ふんわりしたワンピースです。胸元と袖口のおそろいのリボンもかわいい！",
    vrchat_only: false,
  },
  {
    id: "summer_lazy",
    name: "Summer Lazy",
    author: "#Relee",
    booth: "https://booth.pm/ja/items/5830612",
    comment:
      "シルクブラックのキャミワンピースに、透け感のある白いシャツを羽織りました。のんびり過ごしたい日に似合いそうなリラックスコーデです。",
    vrchat_only: false,
  },
  {
    id: "hatsukoi_maid",
    name: "初恋メイド",
    author: "OKITUNELAND",
    booth: "https://booth.pm/ja/items/5945723",
    comment:
      "着物のような長い袖と、真っ白なエプロンを合わせた和風のメイド服です。袖に広がる青いお花の模様がとても綺麗です✨️",
    vrchat_only: false,
  },
  {
    id: "sailor_china",
    name: "セーラーチャイナ",
    author: "P_Store",
    booth: "https://booth.pm/ja/items/5239648",
    comment:
      "セーラー襟とチャイナ服の組み合わせがかわいいお洋服です。ふんわりした白い袖に、淡いミントグリーンとチャコールグレーを合わせています。",
    vrchat_only: false,
  },
  {
    id: "kimono_dress",
    name: "着物ドレス",
    author: "SENITI_STORE",
    booth: "https://booth.pm/ja/items/5094236",
    comment:
      "青と金のバラ柄が華やかな着物ドレスです。大きく広がる振袖と短めの裾に、黒いレースアップブーツを合わせてみました。",
    vrchat_only: false,
  },
  {
    id: "gym_uniform_tracksuit",
    name: "バーチャルギャルみ体操着（ジャージ）",
    author: "ネムタインストア",
    booth: "https://booth.pm/ja/items/7411915",
    comment:
      "赤いジャージ上下にルーズソックスとローファーを合わせた体操着コーデです。いつもとちょっと違うスポーティーな雰囲気に！",
    vrchat_only: false,
  },
  {
    id: "gym_uniform_bloomers",
    name: "バーチャルギャルみ体操着（体操服）",
    author: "ネムタインストア",
    booth: "https://booth.pm/ja/items/7411915",
    comment:
      "体操服をシャツアウトにしてブルマと合わせたバージョンです。こちらもルーズソックスとローファーの組み合わせ！",
    vrchat_only: false,
  },
  {
    id: "sleigh_bell",
    name: "Sleigh Bell",
    author: "meolabs",
    booth: "https://booth.pm/ja/items/9392355",
    comment:
      "赤チェックが華やかなクリスマスモチーフの衣装です✨️ ふわふわのミトンや腰のトナカイのぬいぐるみ、雪の飾りがとってもかわいい冬のお洋服！",
    vrchat_only: false,
  },
];

export const costumes = rawCostumes.map((costume) => ({
  ...costume,
  thumbnail: `/thumbnails/${costume.id}.webp`,
  image: `/images/${costume.id}.webp`,
}));
