function bmi710(){
  var x = document.getElementById('input7101').value;
  var y = document.getElementById('input7102').value;

  // 身長をcmからmに変換
  var height = x / 100;

  // BMIを計算
  var result = y / (height * height);

  // BMIの判定
  if(result < 18.5){
    alert("あなたのBMIは " + result.toFixed(2) + " です。低体重");
  }else{
    if(result < 25){
      alert("あなたのBMIは " + result.toFixed(2) + " です。普通");
    }else{
      alert("あなたのBMIは " + result.toFixed(2) + " です。肥満");
    }
  }
}
