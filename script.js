/*---- DOM参照 ---------------------------*/
const htmlAEl = document.getElementById('a');
const htmlBEl = document.getElementById('b');
const htmlCEl = document.getElementById('c');
const btnEl = document.getElementById('btn');
const resultEl = document.getElementById('result');


/*---- 入力チェック(準備) ---------------------------*/
const inputCheckFunc = () => {
	// 文字を数値に変換
  const numAValue = Number(textAValue.value);
  const numBValue = Number(textBValue.value);
  const numCValue = Number(textCValue.value);

	// それぞれが有限な数値かチェック
  const judgeAFlag = Number.isFinite(numAValue);
  const judgeBFlag = Number.isFinite(numBValue);
  const judgeCFlag = Number.isFinite(numCValue);

	// 3つともOKなら true を返す
  const totalJudgeFlag = judgeAFlag && judgeBFlag && judgeCFlag;
  return totalJudgeFlag;
};

	
/*---- メイン処理 ---------------------------*/	
const mediumNumFunc = () => {
	// 1) 入力取得
  const textAValue = htmlAEl.value;
  const textBValue = htmlBEl.value;
  const textCValue = htmlCEl.value;

	// 2) 入力チェック（不正ならメッセージ表示して return）
  const inputCheckFunc = (textAValue, textBValue, textCValue);
  if (!inputCheckFunc) {
    resultEl.textContent= "⚠️ 3つとも「数値」を入力してください";
    return;
  }

	// 3) 数値化
  const numAValue = Number(textAValue);
  const numBValue = Number(textBValue);
  const numCValue = Number(textCValue);

	// 4) 判定（最大値の決定）
  let mediumValue;

  // A が真ん中の場合
  if ((numAValue <= numBValue && numAValue >= numCValue) ||
      (numAValue >= numBValue && numAValue <= numCValue)) {
    mediumValue = numAValue;
  }
  // B が真ん中の場合
  else if ((numBValue <= numAValue && numBValue >= numCValue) ||
           (numBValue >= numAValue && numBValue <= numCValue)) {
            mediumValue = numBValue;
  }
  // どちらでもなければ C が真ん中
  else {
    mediumValue = numCValue;
  }

	// 5) 表示
  resultEl.textContent = `中間値: ${mediumValue}`;
};
	
/*---- クリックイベント ---------------------------*/	
btnEl.addEventListener('click', () => {
  mediumNumFunc();
});

/*
[自分で定義した関数]
inputCheckFunc => 入力をチェックする関数
mediumNumFunc => 中間値を求める関数

[処理の途中でだけ使う定数]
textAValue => 文字列に変換：A
textBValue
textCValue
numAValue => 数値化：A
numBValue
numCValue
mediumValue => 中間値

[判定]
judgeAFlag => 有効な数値か判定：A
judgeBFlag
judgeCFlag
totalJudgeFlag => 3つとも有効な数値が入力されているか

[DOM要素]HTML要素そのもの（document.getElementById で取得）
htmlAEl => HTML要素抽出：A
htmlBEl => 
htmlCEl => 
btnEl => 真ん中ボタン
resultEl => 結果
*/
