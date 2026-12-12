/** 受信メールの宛先（Workspace のアドレス） */
var TO_EMAIL = 'tomii@ideal-dao.com';

/** PDF 添付の最大サイズ（バイト） */
var MAX_PDF_BYTES = 400000;

/**
 * ideal 公式サイト /api/contact/submit からの POST を受けてメール転送する。
 * JSON の attachments[]（filename / mimeType / contentBase64）があれば PDF を添付する。
 *
 * 重要: コードを保存しただけでは反映されません。
 * 「デプロイ」→「新しいデプロイ」→ ウェブアプリ（実行ユーザー: 自分 / アクセス: 全員）
 *
 * デプロイ後の確認（attached が無い {ok:true} だけなら旧版が動いています）:
 * PDF 付き POST で {"ok":true,"attached":1} が返ること
 */
function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var data = JSON.parse(raw);

    if (!verifyWebhookSecret_(data, e)) {
      return jsonResponse({ ok: false, error: 'unauthorized' });
    }

    var name = data.name || '(未入力)';
    var email = data.email || '(未入力)';
    var company = data.company || '(なし)';
    var message = data.message || '';
    var intent = data.intent || '';
    var service = data.service || '';
    var caseSlug = data.caseSlug || '';
    var submittedAt = data.submittedAt || new Date().toISOString();

    var blobs = buildPdfAttachments_(data.attachments);
    var attachedCount = blobs.length;

    var subject = '[idealお問い合わせ] ' + name;

    var bodyLines = [
      'ideal 公式サイトからのお問い合わせです。',
      '',
      '受信日時: ' + submittedAt,
      'お名前: ' + name,
      'メール: ' + email,
      '会社名: ' + company,
      'intent: ' + intent,
      'service: ' + service,
      'case: ' + caseSlug,
    ];
    if (attachedCount > 0) {
      bodyLines.push('添付PDF: ' + attachedCount + '件');
    }
    bodyLines.push(
      '',
      '---- メッセージ ----',
      message,
      '',
      '---- 返信先 ----',
      email,
    );
    var body = bodyLines.join('\n');

    var mailOptions = {
      to: TO_EMAIL,
      replyTo: email !== '(未入力)' ? email : undefined,
      subject: subject,
      body: body,
    };
    if (attachedCount > 0) {
      mailOptions.attachments = blobs;
    }

    MailApp.sendEmail(mailOptions);

    return jsonResponse({ ok: true, attached: attachedCount });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  }
}

/** ブラウザで開いたときの確認用 */
function doGet() {
  return ContentService.createTextOutput('ideal contact webhook is running').setMimeType(
    ContentService.MimeType.TEXT,
  );
}

function jsonResponse(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON,
  );
}

/**
 * Vercel の CONTACT_WEBHOOK_SECRET と揃える場合:
 * スクリプトプロパティ CONTACT_WEBHOOK_SECRET に同じ値を設定する。
 * （GAS のウェブアプリは Authorization ヘッダーを受け取れないことが多いため、
 *  サイトは JSON の webhookSecret でも送る）
 */
function verifyWebhookSecret_(data, e) {
  var expected = PropertiesService.getScriptProperties().getProperty('CONTACT_WEBHOOK_SECRET');
  if (!expected) {
    return true;
  }
  if (data && data.webhookSecret === expected) {
    return true;
  }
  var authHeader = '';
  if (e && e.headers) {
    authHeader = e.headers.Authorization || e.headers.authorization || '';
  }
  return authHeader === 'Bearer ' + expected;
}

function isPdfBytes_(bytes) {
  if (!bytes || bytes.length < 5 || bytes.length > MAX_PDF_BYTES) {
    return false;
  }
  return (
    bytes[0] === 0x25 &&
    bytes[1] === 0x50 &&
    bytes[2] === 0x44 &&
    bytes[3] === 0x46 &&
    bytes[4] === 0x2d
  );
}

function buildPdfAttachments_(rawAttachments) {
  if (!rawAttachments || Object.prototype.toString.call(rawAttachments) !== '[object Array]') {
    return [];
  }
  var blobs = [];
  for (var i = 0; i < rawAttachments.length; i++) {
    var item = rawAttachments[i];
    if (!item || typeof item !== 'object') {
      continue;
    }
    if (item.mimeType !== 'application/pdf') {
      continue;
    }
    if (typeof item.filename !== 'string' || !/\.pdf$/i.test(item.filename)) {
      continue;
    }
    if (typeof item.contentBase64 !== 'string' || !item.contentBase64) {
      continue;
    }
    var bytes = Utilities.base64Decode(item.contentBase64);
    if (!isPdfBytes_(bytes)) {
      continue;
    }
    blobs.push(Utilities.newBlob(bytes, 'application/pdf', item.filename));
  }
  return blobs;
}