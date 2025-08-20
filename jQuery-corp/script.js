$(function(){
  $('.button-more').on('mouseover' , function (){
    $(this).animate({
      opacity: 0.5,
      marginLeft: 20,
    });
  });
  $('.button-more').on('mouseout' , function (){
    $(this).animate({
      opacity: 1.0,
      marginLeft: 0,
    }, 100);
  });

  //カルーセル
  $('.carousel').slick({
    autoplay: true,
    dots: true,
    inifinite: true,
    autoplaySpeed: 3000,
    arrows: false,
  });

//送信ボタンクリック時の処理
  $('#submit').on('click' , function (event){
    event.preventDefault();
    //入力チェックをした結果をresultに格納
    let result = inputCheck();
    //エラー判定とメッセージを取得
    let error = result.error;
    let message = result.message;

    //エラーがなかったらフォームを送信する
    if(error == false) {
      //フォーム送信は実際には行わず、送信成功メッセージのみ表示する
      alert('お問い合わせを送信しました。');
    } else {
      //エラーメッセージを表示する
      alert(message);
    }
  });
  /*blurは入力フィールドなどの要素が他の要素に切り替わったり、
  クリックが外れたりして、フォーカスが他の要素に移った時に発火する*/
  $('#name').blur(function () {
    inputCheck();
  });
  $('#furigana').blur(function () {
    inputCheck();
  });
  $('#email').blur(function () {
    inputCheck();
  });
  $('#tel').blur(function () {
    inputCheck();
  });
  $('#message').blur(function () {
    inputCheck();
  });
  $('#agree').click(function () {
    inputCheck();
  });

  //お問い合わせフォームの入力チェック
  function inputCheck() {
    //変数messageとerrorをinputCheckの戻り値として返すためのオブジェクトを格納する変数
    let result;//エラーのチェック結果
    //エラーメッセージのテキスト//判定結果に応じて表示するメッセージを格納する
    let message = '';

    //エラーが無ければfalse,エラーがあればtrue//フォームを送信するかどうかを判定する
    let error = false;

    //お名前のチェック
    if($('#name').val() == '') {
      //エラーあり
      $('#name').css('background-color', '#f79999');
      error = true;
      message += 'お名前を入力してください。\n';//未入力の場合
    } else {
      //エラーなし
      $('#name').css('background-color','#fafafa');
    }

    //フリガナのチェック
    if($('#furigana').val() == '') {
      //エラーあり
      $('#furigana').css('background-color','#f79999');
      error = true;
      message += 'フリガナを入力してください。\n';
    } else {
        $('#furigana').css('background-color','#fafafa');
    }

    //お問い合わせ内容のチェック
    if($('#message').val() == ''){
      //エラーあり
      $('#message').css('background-color','#f79999');
      error = true;
      message += 'お問い合わせ内容を入力してください。\n';
    }else {
      //エラーなし
      $('#message').css('background-color','#fafafa');
    }
      //indexOfメソッドで文字列が見つからなかった場合、戻り値は-1
      //メールアドレスのチェック// == -1 で戻り値が見つからない場合。
    if($('#email').val() == '' || 
        $('#email').val().indexOf('@') == -1 || 
        $('#email').val().indexOf('.') == -1 ) {
      //エラーあり
      $('#email').css('background-color','#f79999');
      error = true;
      message += 'メールアドレスが未記入、または「@」「.」が含まれていません。\n';
    } else {
      //エラーなし
      $('#email').css('background-color','#fafafa');
    }

    //電話番号のチェック//入力済みでかつハイフン(-)が無い場合の処理
    if($('#tel').val() != '' && $('#tel').val().indexOf('-') == -1) {
      $('#tel').css('background-color','#f79999');
      error = true;
      message += '電話番号に「-」が含まれていません。\n';
    } else {
      $('#tel').css('background-color','#fafafa');
    }
    //prop(checked)でチェックボックスにチェックが入っているか確認する
    if($('#agree').prop('checked') == false){
      error = true;
      message += 'チェックボックスにチェックしてください\n';
    }

    //エラーの有無で送信ボタンのを切り替え//attr(属性取得)
    if (error == true) {
      $('#submit').attr('src', 'images/button-submit.png')
    } else {
      $('#submit').attr('src', 'images/button-submit-blue.png')
    }
    //オブジェクトでエラー判定とメッセージを返す
    result = {
      error: error,
      message: message
    }
    //戻り値としてエラーがあるかどうかを返す
    return result;
  }
});