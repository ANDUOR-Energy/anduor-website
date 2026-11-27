/* v3.21: năm ngôn ngữ (vi, en, ja, zh, ko). Từ điển chuỗi do JavaScript tạo ra, khóa theo câu tiếng Anh.
   {d0}, {d1}… chỉ khớp chữ số; {0}, {1}… khớp chuỗi bất kỳ (được dịch tiếp nếu có trong từ điển). */
(function () {
  'use strict';
  var LANGS = ['vi', 'en', 'ja', 'zh', 'ko'];
  var D = [
    ['You have ticked {d0} of {d1} items', '{d1}項目中{d0}項目にチェック済み', '您已勾选 {d1} 项中的 {d0} 项', '{d1}개 항목 중 {d0}개를 표시했습니다'],
    ['Questions about this solar quotation:\n', '太陽光発電の見積もりに関する質問：\n', '关于这份光伏报价的问题：\n', '이 태양광 견적서에 대한 질문:\n'],
    ['Copied.', 'コピーしました。', '已复制。', '복사했습니다.'],
    ['The browser blocked copying. Please select the list above and copy it yourself.', 'ブラウザがコピーをブロックしました。上のリストを選択して、ご自身でコピーしてください。', '浏览器阻止了复制。请选中上方列表后自行复制。', '브라우저가 복사를 막았습니다. 위 목록을 선택해 직접 복사해 주세요.'],
    ['Ready: {d0} of {d1}', '準備済み：{d1}項目中{d0}項目', '已准备：{d1} 项中的 {d0} 项', '준비됨: {d1}개 중 {d0}개'],
    ['Remove', '削除', '移除', '삭제'],
    ['Remove {0}', '{0} を削除', '移除 {0}', '{0} 삭제'],
    [' (file type not accepted)', '（対応していないファイル形式）', '（文件格式不受支持）', ' (지원하지 않는 파일 형식)'],
    [' (over 10 MB)', '（10 MB超）', '（超过 10 MB）', ' (10 MB 초과)'],
    [' (5 files at most)', '（最大5ファイル）', '（最多 5 个文件）', ' (최대 5개)'],
    ['Some files were not added: {0}.', '一部のファイルは追加されませんでした：{0}。', '部分文件未添加：{0}。', '일부 파일이 추가되지 않았습니다: {0}.'],
    ['{0} is now part of {1}.', '{0}は現在、{1}に含まれます。', '{0}现属{1}。', '{0}은(는) 현재 {1}에 속합니다.'],
    ['No match. Try another spelling, or a former province name.', '該当なし。別の綴りか、旧省名をお試しください。', '没有匹配项。请换一种拼写，或输入原省名。', '일치하는 항목이 없습니다. 다른 철자나 옛 성 이름으로 찾아보세요.'],
    ['formerly: {0}', '旧：{0}', '原：{0}', '옛 이름: {0}'],
    ['{d0} suggestion(s). Use the up and down arrows, then Enter.', '候補{d0}件。上下の矢印キーで選び、Enterを押してください。', '{d0} 条建议。用上下方向键选择，然后按 Enter。', '추천 {d0}건. 위아래 화살표로 고른 뒤 Enter를 누르세요.'],
    ['Please enter your full name.', '氏名を入力してください。', '请输入姓名。', '성명을 입력해 주세요.'],
    ['Please enter a Zalo/telephone number or an email so we can reply.', '返信のため、Zalo／電話番号またはメールアドレスを入力してください。', '请输入 Zalo/电话号码或电子邮箱，以便我们回复。', '답변을 드릴 수 있도록 Zalo/전화번호 또는 이메일을 입력해 주세요.'],
    ['The telephone number looks incomplete (at least 9 digits).', '電話番号が不完全なようです（9桁以上）。', '电话号码似乎不完整（至少 9 位数字）。', '전화번호가 완전하지 않은 것 같습니다(9자리 이상).'],
    ['The email address is not valid.', 'メールアドレスの形式が正しくありません。', '电子邮箱格式不正确。', '이메일 주소 형식이 올바르지 않습니다.'],
    ['Please choose your province or city.', '省・市を選択してください。', '请选择省/市。', '성/시를 선택해 주세요.'],
    ['Please choose a province or city from the suggestion list.', '候補リストから省・市を選択してください。', '请从建议列表中选择省/市。', '추천 목록에서 성/시를 선택해 주세요.'],
    ['Please attach 5 files at most.', '添付ファイルは最大5つまでです。', '最多附加 5 个文件。', '파일은 최대 5개까지 첨부해 주세요.'],
    ['Please give consent to the processing of personal data before sending.', '送信前に、個人データの処理に同意してください。', '发送前请同意处理个人数据。', '보내기 전에 개인정보 처리에 동의해 주세요.'],
    ['1 item needs attention:', '確認が必要な項目：1件', '有 1 项需要处理：', '확인이 필요한 항목: 1개'],
    ['{d0} items need attention:', '確認が必要な項目：{d0}件', '有 {d0} 项需要处理：', '확인이 필요한 항목: {d0}개'],
    ['ANDUOR enquiry', 'ANDUORへのお問い合わせ', 'ANDUOR 咨询', 'ANDUOR 문의'],
    ['Email ANDUOR.Energy@gmail.com', 'ANDUOR.Energy@gmail.com にメールする', '发送邮件至 ANDUOR.Energy@gmail.com', 'ANDUOR.Energy@gmail.com으로 이메일 보내기'],
    ['the server has not been authorised yet (the site administrator needs to run authorize in Apps Script and deploy a new version)', 'サーバーがまだ承認されていません（サイト管理者がApps Scriptでauthorizeを実行し、新しいバージョンをデプロイする必要があります）', '服务器尚未获得授权（网站管理员需在 Apps Script 中运行 authorize 并部署新版本）', '서버가 아직 승인되지 않았습니다(사이트 관리자가 Apps Script에서 authorize를 실행하고 새 버전을 배포해야 합니다)'],
    ['the server did not answer in time', 'サーバーが時間内に応答しませんでした', '服务器未能及时响应', '서버가 제때 응답하지 않았습니다'],
    ['a file could not be read on this device', 'この端末でファイルを読み込めませんでした', '无法在此设备上读取文件', '이 기기에서 파일을 읽을 수 없습니다'],
    ['a file type is not accepted', '対応していないファイル形式があります', '有文件格式不受支持', '지원하지 않는 파일 형식이 있습니다'],
    ['a file is over 10 MB', '10 MBを超えるファイルがあります', '有文件超过 10 MB', '10 MB를 넘는 파일이 있습니다'],
    ['5 files at most', '最大5ファイル', '最多 5 个文件', '최대 5개'],
    ['full name missing', '氏名が未入力', '缺少姓名', '성명 누락'],
    ['telephone or email missing', '電話番号またはメールが未入力', '缺少电话或电子邮箱', '전화 또는 이메일 누락'],
    ['telephone number incomplete', '電話番号が不完全', '电话号码不完整', '전화번호 불완전'],
    ['email not valid', 'メールアドレスが無効', '电子邮箱无效', '이메일 형식 오류'],
    ['province or city not in the list', '省・市がリストにありません', '省/市不在列表中', '목록에 없는 성/시'],
    ['consent missing', '同意がありません', '尚未同意', '동의 누락'],
    ['too many submissions in a short time, please wait a few minutes', '短時間に送信が多すぎます。数分お待ちください', '短时间内提交次数过多，请稍等几分钟', '짧은 시간에 너무 많이 보냈습니다. 몇 분 뒤 다시 시도해 주세요'],
    ['this site address is not yet allowed by the server', 'このサイトのアドレスはまだサーバーで許可されていません', '服务器尚未允许本网站地址', '이 사이트 주소가 아직 서버에서 허용되지 않았습니다'],
    ['the data sent is too large', '送信データが大きすぎます', '发送的数据过大', '보낸 데이터가 너무 큽니다'],
    ['could not reach the server', 'サーバーに接続できませんでした', '无法连接服务器', '서버에 연결할 수 없습니다'],
    ['the server answered in an unexpected format', 'サーバーの応答形式が想定外です', '服务器返回的格式不符合预期', '서버 응답 형식이 예상과 다릅니다'],
    ['server error', 'サーバーエラー', '服务器错误', '서버 오류'],
    ['server error: {0}', 'サーバーエラー：{0}', '服务器错误：{0}', '서버 오류: {0}'],
    ['Sending…', '送信中…', '正在发送…', '보내는 중…'],
    ['Sending file {d0} of {d1} (part {d2}/{d3})…', 'ファイルを送信中 {d0}/{d1}（パート {d2}/{d3}）…', '正在发送文件 {d0}/{d1}（第 {d2}/{d3} 部分）…', '파일 보내는 중 {d0}/{d1} (부분 {d2}/{d3})…'],
    ['Sending file {d0} of {d1}…', 'ファイルを送信中 {d0}/{d1}…', '正在发送文件 {d0}/{d1}…', '파일 보내는 중 {d0}/{d1}…'],
    ['Saving the request…', 'リクエストを保存中…', '正在保存请求…', '요청 저장 중…'],
    ['Reference code: ', '受付番号：', '参考编号：', '접수 번호: '],
    ['Your request has been received, with {d0} file(s). We will reply by the telephone number or email you gave.', 'リクエストを受け付けました（ファイル{d0}件）。ご記入の電話番号またはメールアドレスにご連絡します。', '我们已收到您的请求，附 {d0} 个文件。我们将通过您留下的电话或电子邮箱回复。', '요청을 접수했습니다(파일 {d0}개). 남겨 주신 전화번호나 이메일로 연락드리겠습니다.'],
    ['Your request has been received. We will reply by the telephone number or email you gave.', 'リクエストを受け付けました。ご記入の電話番号またはメールアドレスにご連絡します。', '我们已收到您的请求，将通过您留下的电话或电子邮箱回复。', '요청을 접수했습니다. 남겨 주신 전화번호나 이메일로 연락드리겠습니다.'],
    ['The request could not be sent ({0}). Please try again, or email the bills to ANDUOR.Energy@gmail.com.', 'リクエストを送信できませんでした（{0}）。もう一度お試しいただくか、請求書を ANDUOR.Energy@gmail.com にメールでお送りください。', '请求未能发送（{0}）。请重试，或将电费单发送至 ANDUOR.Energy@gmail.com。', '요청을 보내지 못했습니다({0}). 다시 시도하시거나 고지서를 ANDUOR.Energy@gmail.com으로 이메일로 보내 주세요.'],
    ['Selected bill files (please attach them to this email):', '選択した請求書ファイル（このメールに添付してください）：', '已选择的电费单文件（请附加到这封邮件）：', '선택한 고지서 파일(이 이메일에 첨부해 주세요):'],
    ['No bill file was selected in the form. Please attach the bills to this email.', 'フォームで請求書ファイルが選択されていません。このメールに請求書を添付してください。', '表单中未选择电费单文件。请将电费单附加到这封邮件。', '양식에서 고지서 파일을 선택하지 않았습니다. 이 이메일에 고지서를 첨부해 주세요.'],
    ['Your email app has opened with the details filled in. Please attach the bills and send it to {0}.', '入力内容が記入された状態でメールアプリが開きました。請求書を添付して {0} へ送信してください。', '邮件应用已打开并填好信息。请附上电费单后发送至 {0}。', '입력한 내용이 채워진 상태로 이메일 앱이 열렸습니다. 고지서를 첨부해 {0}(으)로 보내 주세요.'],
    ['The message and bills have been sent.', 'メッセージと請求書を送信しました。', '留言和电费单已发送。', '메시지와 고지서를 보냈습니다.'],
    ['The intake address could not receive the files. Please email the bills to {0}.', '受付先がファイルを受け取れませんでした。請求書を {0} へメールでお送りください。', '接收地址未能收到文件。请将电费单发送至 {0}。', '접수 주소가 파일을 받지 못했습니다. 고지서를 {0}(으)로 이메일로 보내 주세요.'],
    ['The attached files must total 10 MB or less.', '添付ファイルの合計は10 MB以下にしてください。', '附件总大小不得超过 10 MB。', '첨부 파일은 합계 10 MB 이하여야 합니다.'],
    ['Sending the details and {d0} file(s)…', '入力内容とファイル{d0}件を送信中…', '正在发送信息和 {d0} 个文件…', '입력 내용과 파일 {d0}개를 보내는 중…'],
    ['Thank you. ANDUOR has received your request and {d0} file(s). We will reply by the telephone number or email you gave.', 'ありがとうございます。ANDUORはリクエストとファイル{d0}件を受け付けました。ご記入の電話番号またはメールアドレスにご連絡します。', '谢谢。ANDUOR 已收到您的请求和 {d0} 个文件，我们将通过您留下的电话或电子邮箱回复。', '감사합니다. ANDUOR가 요청과 파일 {d0}개를 받았습니다. 남겨 주신 전화번호나 이메일로 연락드리겠습니다.'],
    ['Thank you. ANDUOR has received your request. We will reply by the telephone number or email you gave.', 'ありがとうございます。ANDUORはリクエストを受け付けました。ご記入の電話番号またはメールアドレスにご連絡します。', '谢谢。ANDUOR 已收到您的请求，我们将通过您留下的电话或电子邮箱回复。', '감사합니다. ANDUOR가 요청을 받았습니다. 남겨 주신 전화번호나 이메일로 연락드리겠습니다.'],
    ['The request could not be sent ({0}). Please try again in a moment, or contact ANDUOR.Energy@gmail.com / +84 976 350 466.', 'リクエストを送信できませんでした（{0}）。少し時間をおいて再度お試しいただくか、ANDUOR.Energy@gmail.com / +84 976 350 466 までご連絡ください。', '请求未能发送（{0}）。请稍后重试，或联系 ANDUOR.Energy@gmail.com / +84 976 350 466。', '요청을 보내지 못했습니다({0}). 잠시 후 다시 시도하시거나 ANDUOR.Energy@gmail.com / +84 976 350 466으로 연락해 주세요.'],
    ['the email service did not accept the request', 'メール送信サービスがリクエストを受け付けませんでした', '邮件服务未接受该请求', '이메일 서비스가 요청을 받지 않았습니다'],
    ['the email service did not confirm receipt', 'メール送信サービスから受信の確認がありませんでした', '邮件服务未确认已收到', '이메일 서비스가 수신을 확인하지 않았습니다'],
    ['this browser cannot attach files to the form', 'このブラウザではフォームにファイルを添付できません', '此浏览器无法在表单中附加文件', '이 브라우저에서는 양식에 파일을 첨부할 수 없습니다'],
    ['the email service is waiting for ANDUOR to activate the form', 'メール送信サービスがANDUORによるフォームの有効化を待っています', '邮件服务正在等待 ANDUOR 激活表单', '이메일 서비스가 ANDUOR의 양식 활성화를 기다리고 있습니다'],
    ['Open menu', 'メニューを開く', '打开菜单', '메뉴 열기'],
    ['Close menu', 'メニューを閉じる', '关闭菜单', '메뉴 닫기']
  ];
  var EXACT = { ja: {}, zh: {}, ko: {} }, TPL = [];
  function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  D.forEach(function (r) {
    if (/\{d?\d\}/.test(r[0])) {
      var order = [];
      var src = esc(r[0]).replace(/\\\{(d?)(\d)\\\}/g, function (_, dg, n) { order.push(+n); return dg ? '(\\d+)' : '([\\s\\S]*?)'; });
      TPL.push({ re: new RegExp('^' + src + '$'), order: order, ja: r[1], zh: r[2], ko: r[3] });
    } else { EXACT.ja[r[0]] = r[1]; EXACT.zh[r[0]] = r[2]; EXACT.ko[r[0]] = r[3]; }
  });
  function tr(en, l) {
    if (l !== 'ja' && l !== 'zh' && l !== 'ko') return null;
    en = String(en);
    if (Object.prototype.hasOwnProperty.call(EXACT[l], en)) return EXACT[l][en];
    for (var i = 0; i < TPL.length; i++) {
      var m = TPL[i].re.exec(en);
      if (!m) continue;
      var args = {};
      TPL[i].order.forEach(function (n, j) { var v = m[j + 1]; var t = tr(v, l); args[n] = t == null ? v : t; });
      return TPL[i][l].replace(/\{d?(\d)\}/g, function (_, n) { return args[n]; });
    }
    return null;
  }
  function cur() { var l = document.documentElement.getAttribute('data-lang'); return LANGS.indexOf(l) >= 0 ? l : 'vi'; }
  function t(en, vi, l) {
    l = l || cur();
    if (l === 'en') return en;
    if (l === 'vi') return vi;
    var r = tr(en, l);
    return r == null ? en : r;
  }
  /* Chọn theo đối tượng {vi, en, ja, zh}. */
  function pick(o, l) { l = l || cur(); return o[l] != null ? o[l] : (o.en != null ? o.en : o.vi); }
  function htmlLang(l) { return l === 'zh' ? 'zh-Hans' : l; }
  window.ANDUOR_I18N = { LANGS: LANGS, cur: cur, t: t, tr: tr, pick: pick, htmlLang: htmlLang };
})();
