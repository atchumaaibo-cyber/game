// おつかいメモの記録を受け取る（v4：終わった後の感想を「感想」タブへ）
function doPost(e) {
  var d = JSON.parse(e.postData.contents);
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var now = new Date();
  if (d.kind === 'kansou') {
    var ks = ss.getSheetByName('感想') || ss.insertSheet('感想');
    if (ks.getLastRow() === 0) ks.appendRow(['受信日時','ID','名前','開始','感想']);
    ks.appendRow([now, d.id, d.name, d.at, d.text]);
    return ContentService.createTextOutput('ok');
  }
  var names = {normal:'ふつう', jama:'じゃまあり', yori:'寄り道あり', fuji:'ループ封じ'};
  var pt = function(t){ return t.ok ? (t.n === 3 ? 10 : 15) : 0; };

  if (d.kind === 'kurabe') {
    var kb = ss.getSheetByName('くらべ') || ss.insertSheet('くらべ');
    if (kb.getLastRow() === 0) kb.appendRow(['受信日時','ID','名前','開始','完了','ふつう1回目','ふつう2回目','ふつう3回目','ラララ1回目','ラララ2回目','ラララ3回目','ふつう平均','ラララ平均','差']);
    var pr = d.prefixes || [[],[]], av = d.avg || ['',''];
    var three = function(a){ return [0,1,2].map(function(i){ return a[i] === undefined ? '' : a[i]; }); };
    kb.appendRow([now, d.id, d.name, d.at, d.done ? '完了' : '途中'].concat(three(pr[0]), three(pr[1]), [av[0], av[1], (av[0] !== '' && av[1] !== '') ? Math.round((av[0] - av[1]) * 10) / 10 : '']));
  } else {
    var sum = ss.getSheetByName('合計') || ss.insertSheet('合計');
    if (sum.getLastRow() === 0) sum.appendRow(['受信日時','ID','名前','開始','完了','合計点','ふつう3','ふつう4','じゃまあり3','じゃまあり4','寄り道あり3','寄り道あり4','ループ封じ3','ループ封じ4']);
    var total = 0, cells = [];
    ['normal','jama','yori','fuji'].forEach(function(k){ [3,4].forEach(function(n){
      var t = (d.trials || []).filter(function(x){ return x.mode === k && x.n === n; })[0];
      cells.push(t ? pt(t) : '');
      if (t) total += pt(t);
    }); });
    sum.appendRow([now, d.id, d.name, d.at, d.done ? '完了' : '途中', total].concat(cells));
  }

  var det = ss.getSheetByName('詳細') || ss.insertSheet('詳細');
  if (det.getLastRow() === 0) det.appendRow(['受信日時','ID','名前','開始','モード','個数','正解','点','位置が合った数','答えるまでの秒','出た順','答えた順','計算正解','寄り道の秒','何個目正解','戸締まり','最初から言えた数']);
  (d.trials || []).forEach(function(t){
    det.appendRow([now, d.id, d.name, d.at, names[t.mode] || t.mode, t.n, t.ok ? 1 : 0, d.kind === 'kurabe' ? '' : pt(t), t.hit, t.sec,
      (t.items || []).join(' '), (t.answer || []).join(' '),
      t.calc === undefined ? '' : t.calc, t.yoriSec === undefined ? '' : t.yoriSec,
      t.where === undefined ? '' : (t.where ? 1 : 0), t.lock === undefined ? '' : (t.lock ? 1 : 0),
      t.prefix === undefined ? '' : t.prefix]);
  });
  return ContentService.createTextOutput('ok');
}
