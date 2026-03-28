"use client";

import { useState } from "react";
import { Send, RefreshCcw, Loader2, Smartphone, Signal, Users, Home as HomeIcon, Cake, CreditCard, Wallet, Sparkles, CheckCircle2, ChevronRight, AlertCircle, Info } from "lucide-react";

type DiagnosisResult = {
  brand: string;
  planName: string;
  price: string;
  dataAmount: string;
  options: string;
  pointsContext?: string;
  reason: string;
  color: string;
};

const defaultForm = {
  carrier: "",
  dataUsage: "",
  internet: "",
  family: "",
  ageGroup: "",
  paymentMethod: "",
  paymentAmount: "",
};

export default function Home() {
  const [form, setForm] = useState(defaultForm);
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const [result, setResult] = useState<DiagnosisResult | null>(null);

  const calculateOptimalPlan = (form: typeof defaultForm): DiagnosisResult => {
    const { carrier, dataUsage, internet, family, ageGroup, paymentMethod, paymentAmount } = form;

    const isHeavyPayment = paymentAmount === "月間8万円以上";
    const isMediumPayment = paymentAmount === "月間4万円〜8万円未満";
    const isPayPay = paymentMethod === "PayPay / PayPayカード";
    const isAuPay = paymentMethod === "au PAY / au PAYゴールドカード";
    const isDBarai = paymentMethod === "d払い / dカード";
    const isRakuten = paymentMethod === "楽天ペイ / 楽天カード";

    // 12歳以下がいる場合 (最強こども割優先)
    if (ageGroup === "U12 (12歳以下) がいる") {
      return {
        brand: "楽天モバイル",
        planName: "最強こどもプログラム",
        price: "実質 528円/人",
        dataAmount: "月3GBまで（超過時も上限定額）",
        options: "Rakuten Linkで国内通話無料",
        pointsContext: "お子様名義でのポイント還元により、3GBまで実質528円となります。",
        reason: "12歳以下のお子様がいるご家庭の場合、ポイント還元により月間3GBまでなら指定年齢まで永続的に実質528円という驚異的な安さで利用でき、非常に推奨されます。",
        color: "from-pink-500 to-rose-600"
      };
    }

    // シニア (65歳以上)
    if (ageGroup === "シニア (65歳以上)" && dataUsage === "3GB未満 (ほとんど使わない)") {
      return {
        brand: "楽天モバイル",
        planName: "最強シニアプログラム",
        price: "実質 858円/人",
        dataAmount: "月3GBまで（超過対応）",
        options: "安心パック半額（1,100円） / 通話無料",
        pointsContext: "シニア向け還元プログラム適用により、110ポイントが毎月還元されます。",
        reason: "毎月のシニアプログラムポイント還元により実質858円から利用できるほか、遠隔サポート等の安心パックが安価に付帯するためITリテラシーに不安がある場合でも最適です。",
        color: "from-pink-500 to-rose-600"
      };
    }

    // 無制限（50GB以上）＋ 高額決済（ポイ活・マネ活経済圏）
    if (dataUsage === "50GB以上 (制限を気にせず使いたい)") {
      // ソフトバンク＋PayPay経済圏
      if (isPayPay && (isHeavyPayment || isMediumPayment) && carrier.includes("ソフトバンク") && internet.includes("光回線 (スマホとセット)") && family === "3人以上") {
        return {
          brand: "ソフトバンク",
          planName: isHeavyPayment ? "ペイトク無制限" : "ペイトク50",
          price: isHeavyPayment ? "実質 3,128円/人" : "実質 3,528円/人",
          dataAmount: isHeavyPayment ? "無制限" : "月間50GB",
          options: "ペイトク還元・新みんな家族割・おうち割・カード割",
          pointsContext: isHeavyPayment 
            ? "PayPay月間8万円以上利用による還元（4,000pt/月）を通信費から差し引いた実質金額です。"
            : "PayPay月間約5万円利用による還元（約2,500pt/月）を通信費から差し引いた実質金額です。",
          reason: "PayPayでの高額決済（月間4.4万円以上が損益分岐）を行っている場合、ポイント還元率が上乗せされるペイトクプランが経済的に最も優位になります。",
          color: "from-slate-400 to-slate-500"
        };
      }
      
      // au＋au PAY経済圏
      if (isAuPay && (isHeavyPayment || isMediumPayment) && carrier.includes("au") && internet.includes("光回線 (スマホとセット)")) {
        return {
          brand: "au",
          planName: "使い放題MAX＋ マネ活2",
          price: "実質 1,638円/人〜",
          dataAmount: "無制限",
          options: "スマートバリュー・金融特典（au PAY決済・クレカ還元・金利優遇）",
          pointsContext: "au PAY ゴールドカードでの各種還元や銀行金利優遇等を含む各種金融関連メリットをフル適用した実質負担額です。",
          reason: "au経済圏（銀行、カード、決済）を利用中で高額決済を行う場合、多様な還元が合算されるマネ活2プランが実質負担を極限まで押し下げます。",
          color: "from-orange-500 to-orange-600"
        };
      }

      // ドコモ＋d払い経済圏
      if (isDBarai && isHeavyPayment && carrier.includes("ドコモ") && internet.includes("光回線 (スマホとセット)") && family === "3人以上") {
        return {
          brand: "NTTドコモ",
          planName: "ポイ活 MAX",
          price: "実質 2,948円/人",
          dataAmount: "無制限",
          options: "ドコモ光セット割・みんなドコモ割・ｄカードお支払割・ポイ活還元",
          pointsContext: "dカードPLATINUM等による月間決済還元上限（約4,000pt＋α）を適用した実質金額です。",
          reason: "d払いやdカードでの決済額が多く、さらにご家族・光回線がドコモに集中しているため、ポイ活MAXでの高額還元を加味した実質料金が最も安くなります。",
          color: "from-red-600 to-rose-700"
        };
      }

      // 家族・光でまとまっているが決済がそこまで高くない場合（メインブランド維持）
      if (internet.includes("光回線 (スマホとセット)") && family === "3人以上") {
        if (carrier.includes("ドコモ")) return {
          brand: "NTTドコモ",
          planName: "eximo",
          price: "4,928円/人",
          dataAmount: "無制限",
          options: "ドコモ光セット割・みんなドコモ割適用時",
          reason: "ご家族でのドコモ利用と光セットの恩恵が大きいため、決済額による『ポイ活MAX』以外の純粋な無制限プランとしてはeximoが最安維持となります。",
          color: "from-red-600 to-rose-700"
        };
        if (carrier.includes("ソフトバンク")) return {
          brand: "ソフトバンク",
          planName: "メリハリ無制限+",
          price: "4,928円/人",
          dataAmount: "無制限",
          options: "おうち割光セット・新みんな家族割適用時",
          reason: "ご家族や光セットの恩恵が最大限受けられるため、PayPay決済額が月4.4万円を下回る場合はメリハリ無制限＋が最安維持ルートです。",
          color: "from-slate-400 to-slate-500"
        };
        if (carrier.includes("au")) return {
          brand: "au",
          planName: "使い放題MAX 5G",
          price: "5,258円/人",
          dataAmount: "無制限",
          options: "auスマートバリュー・家族割プラス適用時",
          reason: "光回線と家族割を適用させることで、標準的な無制限プランの中では比較的安価に維持可能です。",
          color: "from-orange-500 to-orange-600"
        };
      }

      // 上記のどれにも属さない、または単独、乗換希望
      return {
        brand: "楽天モバイル",
        planName: "Rakuten最強プラン",
        price: family.includes("1人") ? "3,278円/人" : "3,168円/人",
        dataAmount: "無制限",
        options: "最強家族プログラム(家族時) / Rakuten Link国内通話無料",
        reason: "複雑な光回線のセット割や特定クレジットカードの高額決済条件を一切排除した場合、どれだけ使っても上限額が3千円台の楽天モバイルが全キャリアの中で最安になります。",
        color: "from-pink-500 to-rose-600"
      };
    }

    // 少容量（3GB未満）
    if (dataUsage === "3GB未満 (ほとんど使わない)") {
      if (carrier.includes("ドコモ") && internet.includes("光回線 (スマホとセット)")) {
        return {
          brand: "NTTドコモ",
          planName: "irumo 3GB",
          price: "880円/人",
          dataAmount: "月3GB",
          options: "ドコモ光セット割・dカードお支払割適用",
          reason: "ドコモ光をご利用中の場合、セット割がフル適用されるirumoの3GBプランが通信品質（5G対応等）を担保しながら実質880円に下がるため最適です。0.5GBプラン(550円)は4Gのみで超過後128kbpsとなるため非推奨です。",
          color: "from-red-500 to-red-600"
        };
      }
      if (carrier.includes("ソフトバンク") && internet.includes("光回線 (スマホとセット)")) {
         return {
           brand: "ワイモバイル",
           planName: "シンプル3 S",
           price: "858円/人 または 1,078円/人",
           dataAmount: "月4GB (通常)",
           options: "おうち割光セット＋PayPayカードゴールド割 (適用時858円)",
           pointsContext: "PayPayカード ゴールドでお支払いの場合、割引が増額され月額858円となります。",
           reason: "ソフトバンク系列と光セット割が利用可能なため、ワイモバイルが最安です。PayPayカードゴールドがあれば、圧倒的な低価格に押し下げられます。",
           color: "from-red-500 to-rose-600"
         };
      }
      if (carrier.includes("au") && internet.includes("光回線 (スマホとセット)")) {
         return {
           brand: "UQモバイル",
           planName: "トクトクプラン2 または ミニミニプラン",
           price: "1,078円/人",
           dataAmount: "最大30GB (親子応援時) または 月4GB",
           options: "自宅セット割適用＋UQ親子応援割等のキャンペーン併用時",
           reason: "au系列と光等のセット割が利用できるため、品質の高いUQモバイルが1,000円前後で利用できます。親子応援割などの併用でさらに恩恵が大きくなります。",
           color: "from-blue-600 to-indigo-600"
         };
      }

      return {
        brand: "LINEMO",
        planName: "ベストプラン",
        price: "1,080円/人",
        dataAmount: "月3GB未満",
        options: "LINEギガフリー・各種キャンペーン中",
        reason: "複雑な固定回線や家族割なしで単独契約した場合の最安値クラスです。LINEの通信量がノーカウントになるため、3GB未満のユーザーに最適です。",
        color: "from-green-500 to-emerald-500"
      };
    }

    // 中・大容量（3〜20GB、20〜50GB）
    if (dataUsage.includes("20GB") || dataUsage.includes("50GB")) {
      const isLarge = dataUsage.includes("50GB"); // 20-50GB

      if (carrier.includes("ソフトバンク") && internet.includes("光回線 (スマホとセット)")) {
         return {
           brand: "ワイモバイル",
           planName: isLarge ? "シンプル3 L" : "シンプル3 M",
           price: isLarge ? "3,058円/人" : "1,958円/人",
           dataAmount: isLarge ? "月35GB" : "月30GB",
           options: "おうち割光セット ＋ PayPayカードゴールド割(適用後の最安値)",
           pointsContext: "PayPayカード ゴールド割引（-550円）を加味した最安値です。",
           reason: "ソフトバンク光とのセット割やPayPayカードを紐付けることで、中・大容量プランが他社と比較して驚異的な価格まで引き下げられます。Lプランには10分かけ放題も標準付帯します。",
           color: "from-red-500 to-rose-600"
         };
      }

      // UQモバイル コミコミプランバリューの表示条件 (au系wifi または auPAY4万円以上)
      const hasAuHikari = carrier.includes("au") && internet.includes("光回線");
      const hasAuPayMediumOrMore = isAuPay && (isHeavyPayment || isMediumPayment);

      if (hasAuHikari || hasAuPayMediumOrMore) {
         return {
           brand: "UQモバイル",
           planName: "コミコミプランバリュー",
           price: "3,828円/人",
           dataAmount: "月35GB",
           options: "10分以内かけ放題標準付帯（単独完結）",
           reason: "au経済圏（光回線またはau PAYの積極利用）にいるため、大容量（35GB）と10分かけ放題がまとまったUQコミコミプランが最適です。",
           color: "from-blue-600 to-indigo-600"
         };
      }

      // ahamoの表示条件 (d払い利用者のみ)
      if (isDBarai) {
        return {
          brand: "ahamo",
          planName: "ahamo",
          price: "2,970円/人",
          dataAmount: "月30GB",
          options: "5分以内かけ放題・ポイ活オプション追加可能",
          pointsContext: "d払いで月間2.2万円以上決済する場合、月額2,200円のポイ活オプションがポイントで全額相殺され、総還元率が向上します。",
          reason: "d払いをご利用中のため、ドコモ品質の大容量30GBに5分かけ放題が付き、ポイ活の親和性が最も高いahamoが推奨されます。",
          color: "from-purple-500 to-indigo-500"
        };
      }

      // 楽天モバイル（それ以外はすべて楽天へ）
      return {
        brand: "楽天モバイル",
        planName: "Rakuten最強プラン",
        price: family.includes("1人") ? "3,278円/人" : "3,168円/人",
        dataAmount: "無制限（20GBまでなら2,178円）",
        options: "最強家族プログラム(家族時) / Rakuten Link国内通話無料",
        reason: "複雑な光回線セット割や特定コード決済の高額利用といった条件に縛られない場合、使った分だけ支払う段階制かつ、どれだけ使っても上限が3千円台の楽天モバイルが最もコストパフォーマンスに優れます。",
        color: "from-pink-500 to-rose-600"
      };
    }

    // フォールバック
    return {
        brand: "楽天モバイル",
        planName: "Rakuten最強プラン",
        price: family.includes("1人") ? "3,278円/人" : "3,168円/人",
        dataAmount: "無制限（段階制）",
        options: "最強家族プログラム(家族時) / Rakuten Link国内通話無料",
        reason: "お客様のご利用状況では、店舗サポートなどの付加価値よりも、シンプルな料金体系で最安となる楽天モバイルのワンプランが最も合致しています。",
        color: "from-pink-500 to-rose-600"
    };
  };

  const handleStartDiagnosis = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.carrier || !form.dataUsage || !form.internet || !form.family || !form.ageGroup || !form.paymentMethod || !form.paymentAmount) {
      alert("すべての項目を選択してください");
      return;
    }

    setIsDiagnosing(true);
    
    setTimeout(async () => {
      const diagnosis = calculateOptimalPlan(form);
      setResult(diagnosis);
      setIsDiagnosing(false);

      try {
        await fetch("/api/diagnose", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...form, suggestedPlan: diagnosis.brand }),
        });
      } catch (err) {
        // Ignored
      }
    }, 1200);
  };

  const handleReset = () => {
    setResult(null);
    setForm(defaultForm);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ──────────────────────────────────
  // 入力フォーム画面
  // ──────────────────────────────────
  if (!result && !isDiagnosing) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute top-[-120px] left-[-80px] w-[350px] h-[350px] bg-sky-500/20 rounded-full blur-3xl animate-float pointer-events-none" />
        <div className="absolute bottom-[-100px] right-[-60px] w-[300px] h-[300px] bg-emerald-500/15 rounded-full blur-3xl animate-float-delayed pointer-events-none" />

        <div className="max-w-md w-full relative z-10 py-8">
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">
            <div className="bg-gradient-to-r from-sky-500 to-emerald-500 p-6 text-center relative">
              <div className="absolute inset-0 bg-black/10" />
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm mb-3">
                  <Sparkles size={24} className="text-white" />
                </div>
                <h1 className="text-2xl font-bold text-white tracking-tight">スマホ料金AIコンサル</h1>
                <p className="text-sm text-white/90 mt-1">2026年最新の「経済圏データ」から<br />最安となるプランを即座に導き出します</p>
              </div>
            </div>

            <form onSubmit={handleStartDiagnosis} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                  <Smartphone size={15} className="text-sky-400" /> 現在のキャリア
                </label>
                <select className="form-select w-full bg-slate-800/80 text-slate-100 rounded-lg p-2.5 border border-slate-700 focus:outline-none focus:border-sky-500" value={form.carrier} onChange={(e) => setForm({...form, carrier: e.target.value})}>
                  <option value="" disabled>選択してください</option>
                  <option value="ドコモ (ahamo含む)">ドコモ (ahamo含む)</option>
                  <option value="au (UQ含む)">au (UQ含む)</option>
                  <option value="ソフトバンク (ワイモバ含む)">ソフトバンク (ワイモバ含む)</option>
                  <option value="楽天モバイル">楽天モバイル</option>
                  <option value="格安SIM (MVNO)">格安SIM (MVNO)</option>
                  <option value="わからない">わからない</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                  <Signal size={15} className="text-sky-400" /> 月のギガ数 (データ通信量)
                </label>
                <select className="form-select w-full bg-slate-800/80 text-slate-100 rounded-lg p-2.5 border border-slate-700 focus:outline-none focus:border-sky-500" value={form.dataUsage} onChange={(e) => setForm({...form, dataUsage: e.target.value})}>
                  <option value="" disabled>選択してください</option>
                  <option value="3GB未満 (ほとんど使わない)">3GB未満 (ほとんど使わない)</option>
                  <option value="3〜20GB (そこそこ使う)">3〜20GB (そこそこ使う)</option>
                  <option value="20〜50GB (動画などよく見る)">20〜50GB (動画等よく見る)</option>
                  <option value="50GB以上 (制限を気にせず使いたい)">50GB以上 (無制限)</option>
                  <option value="わからない">わからない</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                  <HomeIcon size={15} className="text-sky-400" /> 自宅のネット回線
                </label>
                <select className="form-select w-full bg-slate-800/80 text-slate-100 rounded-lg p-2.5 border border-slate-700 focus:outline-none focus:border-sky-500" value={form.internet} onChange={(e) => setForm({...form, internet: e.target.value})}>
                  <option value="" disabled>選択してください</option>
                  <option value="光回線 (スマホとセット)">光回線 (スマホとセットで割引済)</option>
                  <option value="光回線 (スマホと別)">光回線 (スマホとは別会社)</option>
                  <option value="ホームルーター／WiMAX等">ホームルーター／WiMAX等</option>
                  <option value="なし">なし</option>
                  <option value="わからない">わからない</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
                    <Users size={14} className="text-sky-400" /> 家族構成設定
                  </label>
                  <select className="form-select w-full bg-slate-800/80 text-slate-100 rounded-lg p-2.5 border border-slate-700 focus:outline-none focus:border-sky-500 text-sm" value={form.family} onChange={(e) => setForm({...form, family: e.target.value})}>
                    <option value="" disabled>回線数</option>
                    <option value="1人 (単身)">1人 (単身)</option>
                    <option value="2人">2人</option>
                    <option value="3人以上">3人以上</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-1.5">
                    <Cake size={14} className="text-sky-400" /> ご年齢層設定
                  </label>
                  <select className="form-select w-full bg-slate-800/80 text-slate-100 rounded-lg p-2.5 border border-slate-700 focus:outline-none focus:border-sky-500 text-sm" value={form.ageGroup} onChange={(e) => setForm({...form, ageGroup: e.target.value})}>
                    <option value="" disabled>利用者の層</option>
                    <option value="U12 (12歳以下) がいる">U12 (12歳以下)</option>
                    <option value="U18 (18歳以下) がいる">U18 (18歳以下)</option>
                    <option value="一般 (19〜64歳)">一般 (19〜64歳)</option>
                    <option value="シニア (65歳以上)">シニア (65歳以上)</option>
                  </select>
                </div>
              </div>

              {/* クレジットカード・決済アプリ */}
              <div className="pt-2 border-t border-slate-800">
                <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                  <CreditCard size={15} className="text-emerald-400" /> メインで利用中の決済アプリ・カード
                </label>
                <select className="form-select w-full bg-slate-800/80 text-slate-100 rounded-lg p-2.5 border border-slate-700 focus:outline-none focus:border-emerald-500 mb-3" value={form.paymentMethod} onChange={(e) => setForm({...form, paymentMethod: e.target.value})}>
                  <option value="" disabled>選択してください</option>
                  <option value="PayPay / PayPayカード">PayPay / PayPay（ゴールド）カード</option>
                  <option value="au PAY / au PAYゴールドカード">au PAY / au PAY（ゴールド）カード</option>
                  <option value="d払い / dカード">d払い / dカード（PLATINUM等含む）</option>
                  <option value="楽天ペイ / 楽天カード">楽天ペイ / 楽天カード</option>
                  <option value="特に決まったサービスはない">特に決まったサービスはない</option>
                </select>

                <label className="block text-sm font-medium text-slate-300 mb-1.5 flex items-center gap-2">
                  <Wallet size={15} className="text-emerald-400" /> 月間の概算利用金額 (日常の決済額)
                </label>
                <select className="form-select w-full bg-slate-800/80 text-slate-100 rounded-lg p-2.5 border border-slate-700 focus:outline-none focus:border-emerald-500" value={form.paymentAmount} onChange={(e) => setForm({...form, paymentAmount: e.target.value})}>
                  <option value="" disabled>選択してください</option>
                  <option value="月間3万円未満">月間3万円未満（ほとんど使わない）</option>
                  <option value="月間4万円〜8万円未満">月間4万円〜8万円未満（そこそこ使う）</option>
                  <option value="月間8万円以上">月間8万円以上（日常決済をすべて集約）</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-bold rounded-xl p-4 mt-2 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 text-lg shadow-lg shadow-emerald-500/20"
              >
                最新データで無料診断する <ChevronRight size={20} />
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // ──────────────────────────────────
  // ローディング
  // ──────────────────────────────────
  if (isDiagnosing) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-4 relative overflow-hidden space-y-6">
        <div className="absolute top-[-120px] left-[-80px] w-[350px] h-[350px] bg-emerald-500/20 rounded-full blur-3xl animate-pulse pointer-events-none" />
        <Loader2 className="animate-spin text-emerald-400" size={60} />
        <p className="text-xl font-bold text-white tracking-wide animate-pulse">
          決済経済圏のデータを計算中...
        </p>
      </div>
    );
  }

  // ──────────────────────────────────
  // 診断結果画面
  // ──────────────────────────────────
  if (result) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center py-10 px-4 relative overflow-hidden">
        <div className="max-w-2xl w-full relative z-10 space-y-6">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">最適解プランの分析完了 🎉</h1>
            <p className="text-slate-400">あなたの現在の経済圏を含めた最もお得なプランです</p>
          </div>

          <div className={`bg-gradient-to-br ${result.color} p-[1px] rounded-3xl shadow-2xl overflow-hidden`}>
            <div className="bg-slate-900 rounded-[23px] overflow-hidden">
              <div className={`bg-gradient-to-r ${result.color} p-6 pb-8 text-center text-white relative`}>
                <div className="absolute inset-0 bg-black/10" />
                <div className="relative z-10 flex flex-col items-center">
                  <span className="bg-white/20 backdrop-blur text-white text-xs font-bold px-3 py-1 rounded-full mb-3 shadow">
                    RECOMMENDED
                  </span>
                  <p className="text-lg font-medium opacity-90 mb-1">{result.brand}</p>
                  <h2 className="text-4xl font-extrabold tracking-tight drop-shadow-sm">{result.planName}</h2>
                </div>
              </div>

              <div className="p-6 md:p-8 -mt-6 bg-slate-900 relative z-20 rounded-t-3xl border-t border-slate-800">
                <div className="flex flex-col md:flex-row gap-6 mb-6 mt-2 items-center justify-center">
                  <div className="text-center">
                    <p className="text-slate-400 text-sm font-medium mb-1">ポイント還元等フル適用後 最安実質金額</p>
                    <p className="text-yellow-400 text-5xl font-black">{result.price}</p>
                  </div>
                </div>

                {/* 免責書き（ポイント還元） */}
                {result.pointsContext ? (
                  <div className="bg-yellow-500/10 p-4 rounded-lg flex items-start gap-2 mb-6 border border-yellow-500/20">
                    <Info size={18} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm text-yellow-500/90 font-bold mb-1">実質料金の計算について</p>
                      <p className="text-xs text-slate-300 leading-relaxed text-justify">
                        【ポイント還元】{result.pointsContext}<br />
                        ※各種割引（ネット割・家族割・指定カード払割等）に加え、申告された決済額に応じた月次還元ポイントを通信費用から相殺した場合の見込み実質金額です。実際の還元額や引落額はご利用状況により変動します。
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="bg-slate-800/50 p-3 rounded-lg flex items-start gap-2 mb-6 border border-slate-700/50">
                    <AlertCircle size={16} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                    <p className="text-xs text-slate-300 leading-relaxed">
                      ※ご申告条件に基づき、各種割引（光セット割、家族割等）をフル適用した場合の通信費です。実際の月額はご契約状況により異なる場合があります。
                    </p>
                  </div>
                )}

                <div className="space-y-3">
                  <div className="bg-slate-800/60 p-4 rounded-2xl flex items-center justify-between border border-slate-700">
                    <div className="flex items-center gap-3">
                      <div className="bg-slate-700 p-2 rounded-lg text-slate-300"><Signal size={18} /></div>
                      <span className="text-slate-300 text-sm font-medium">データ通信量</span>
                    </div>
                    <span className="text-white font-bold">{result.dataAmount}</span>
                  </div>

                  <div className="bg-slate-800/60 p-4 rounded-2xl flex items-center justify-between border border-slate-700">
                    <div className="flex items-center gap-3">
                      <div className="bg-slate-700 p-2 rounded-lg text-slate-300"><Sparkles size={18} /></div>
                      <span className="text-slate-300 text-sm font-medium">適用される主な割引・特典</span>
                    </div>
                    <span className="text-white font-bold text-sm text-right max-w-[50%]">{result.options}</span>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-800">
                   <h3 className="text-white font-bold mb-3 flex items-center gap-2 text-lg">
                     <CheckCircle2 size={20} className="text-emerald-400" /> プロの視点：選定理由
                   </h3>
                   <p className="text-slate-300 leading-relaxed text-sm md:text-base">{result.reason}</p>
                </div>
              </div>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors font-medium border border-transparent hover:border-slate-700 cursor-pointer"
          >
            <RefreshCcw size={18} /> 最初から診断をやり直す
          </button>
        </div>
      </div>
    );
  }

  return null;
}
