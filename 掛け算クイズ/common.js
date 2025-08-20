// common.js

const GACHA_ITEMS = [
  { id: 1, name: "⭐ラッキースター", rarity: "rare" },
  { id: 2, name: "🍭キャンディ", rarity: "normal" },
  { id: 3, name: "🐱ねこシール", rarity: "normal" },
  { id: 4, name: "🎉クラッカー", rarity: "normal" },
  { id: 5, name: "👑王冠バッジ", rarity: "rare" },
  { id: 6, name: "🌈にじまほう", rarity: "rare" },
  { id: 7, name: "🎁ボーナス解放", rarity: "rare" },
  { id: 8, name: "🐶わんちゃん", rarity: "normal" },
  { id: 9, name: "🍀クローバー", rarity: "normal" },
  { id: 10, name: "🌟パーフェクト", rarity: "legend" }
];

// アイテムを保存する
function saveItem(id) {
  let owned = JSON.parse(localStorage.getItem("gacha_owned") || "[]");
  if (!owned.includes(id)) {
    owned.push(id);
    localStorage.setItem("gacha_owned", JSON.stringify(owned));
  }
}

// 保存されてるアイテム一覧を取得
function loadOwnedItems() {
  return JSON.parse(localStorage.getItem("gacha_owned") || "[]");
}
