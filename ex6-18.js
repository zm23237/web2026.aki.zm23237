function imgchange1(){
    // 画像を変更する
    document.getElementById('logo').src = './image/image4.jpg';

    // 3秒後に元の画像に戻す
    setTimeout("imgchange2()",3000);
}

function imgchange2(){
    // 元の画像に戻す
    document.getElementById('logo').src = './image/image3.jpg';
}
