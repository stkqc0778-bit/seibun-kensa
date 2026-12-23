// 成分記録・変化点ビューの設定。ここには合言葉を入れません（合言葉は画面で入力します）。
//   syncUrl  … 鋳造品質DB のウェブアプリURL（…/exec）
//   koudoUrl … 硬度日報（Koudo-kensa）の Apps Script のURL（硬度日報の config.js の syncUrl と同じもの）。変化点ビューで硬度を出すのに使う
//   koudoMasterUrl … 硬度日報の品番マスター（同じ GitHub アカウントなら変更不要）
window.APP_CONFIG = {
  appName: "成分記録",
  syncUrl: "https://script.google.com/macros/s/AKfycbwevIjcBwywPm7kLtue-Rx9lqdkRE8GTGM8Dys583vPO7A84ORlrV607I1Y_v2alMRNRA/exec",
  koudoUrl: "https://script.google.com/macros/s/AKfycbzjNYDi6EAjHn7VIl9f8phgJCSaiPE8-zlIE59Dj24QEZ02s36BW5k28HR7Q7WWgZ8wdA/exec",
  koudoMasterUrl: "../Koudo-kensa/master.js"
};