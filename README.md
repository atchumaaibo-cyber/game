# game

ユウマのブラウザ 3D ゲーム（Three.js）。

- **ユウマクエスト**: 王様から使命を受けた犬の勇者ユウマが、城を出た途端にオヤツを見つけて食べて、使命を忘れてエンディングになる 2 分ほどのゲーム
- **FPS**: 箱庭の中でキャラを選び、選ばれなかった犬とアッチが敵になる。オヤツをあげると敵は夢中になって動かなくなる

素材（3Dモデル・箱庭）は `assets/`、説明は [docs/assets.md](docs/assets.md)。

## アセット

- `assets/models/<キャラ>/` … ユウマ・プードル・ポメ・あっち・ぽんねこの GLB（骨・動き入り）と表情の画像
- `assets/stage/shizuoka_hakoniwa.glb` … 静岡の箱庭（ゲームの舞台）

## ゲーム

- [ユウマクエスト](games/yuma-quest/README.md)（`games/yuma-quest/index.html`）
- [犬FPS](games/dog-fps/README.md)（`games/dog-fps/index.html`）

- [おつかいメモ](games/otsukai-memo/README.md)（`games/otsukai-memo/index.html`）… ワーキングメモリで遊ぶ記憶ゲーム。4モード・名前ごとの記録つき

## 道具

- [パンデミック 2卓そろえ山札](games/pandemic/README.md)（`games/pandemic/index.html`）… ボードゲームを2卓で同じカード順で遊ぶためのスマホ用ページ
- [とびっきりうれしいね カラオケガイド](games/tobikkiri-karaoke/README.md)（`games/tobikkiri-karaoke/index.html`）… スマホで歌に合わせて歌詞と五線譜を追えるページ。おまけの歌詞の変わる所は合言葉つき

## ブラウザで遊ぶ（GitHub Pages）

リポジトリの Settings → Pages で `main` ブランチ・`/(root)` を選ぶと、`https://atchumaaibo-cyber.github.io/game/` でトップページが開き、そこから2本のゲームを遊べる。ダウンロード不要。
