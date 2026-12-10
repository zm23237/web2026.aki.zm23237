function leap(){
  var x = document.getElementById('year').value;

  if(x % 400 == 0){
    alert(x + "年は閏年です。");
  }else{
    if(x % 100 == 0){
      alert(x + "年は平年です。");
    }else{
      if(x % 4 == 0){
        alert(x + "年は閏年です。");
      }else{
        alert(x + "年は平年です。");
      }
    }
  }
}
