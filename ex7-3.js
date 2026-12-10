function bmi(){
  var x = document.getElementById('input1').value;
  var y = document.getElementById('input2').value;

  // 身長をcmからmに変換
  var height = x / 100;

  // BMIを計算
  var result = y / (height * height);

  // 小数点第2位まで表示
  alert("あなたのBMIは " + result.toFixed(2) + " です。");
}
