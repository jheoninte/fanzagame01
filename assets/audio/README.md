# 音声の置き場所

このフォルダ (`assets/audio/`) に、下の**ファイル名どおり**に置くだけで鳴ります。拡張子は `mp3` / `ogg` / `wav` / `m4a` のどれでも可 (mp3 推奨)。
置いたら `node tools/assets.js` を実行 (manifest 更新) → ブラウザをリロード。
無いファイルは無音 (BGM) / 内蔵の合成音 (効果音) になるので、1曲ずつ足していけます。

| ファイル名 | 流れる場面 | 長さの目安 |
|---|---|---|
| `bgm_title.mp3` | タイトル / キャラ選択 | 1:30〜2:30 (ループ) |
| `bgm_main.mp3` | 育成パート (毎週のコマンド選択) | 2:00〜3:00 (ループ) |
| `bgm_event.mp3` | イベント発生中 | 1:00〜2:00 (ループ) |
| `bgm_live.mp3` | ライブ本番の結果表示 | 1:00〜2:00 (ループ) |
| `bgm_main_kotoha` / `_ren` / `_mio` / `_chisato` `.mp3` | キャラ別の育成パート (無ければ `bgm_main`) | 2:00〜3:00 (ループ) |
| `bgm_main_hype.mp3` | ライブ直前の週 (3・7・11週…) の育成パート。キャラ別より優先 | 2:00〜3:00 (ループ) |
| `bgm_live_final.mp3` | 最終/大舞台のライブ (12週モード=3回目、24週モード=最後の2回)。無ければ `bgm_live` | 1:00〜2:00 |
| `bgm_burst.mp3` | 炎上発生時 (終わると育成BGMに戻る) | 0:30〜0:45 |
| `bgm_ending_good.mp3` | エンディング: 伝説 / 二人三脚 / 卒業 | 1:30〜2:30 |
| `bgm_ending_sad.mp3` | エンディング: 中途 / 燃え尽き | 1:30〜2:30 |
| `sfx_tap` | ボタン | 0.14秒 |
| `sfx_select` | コマンド/キャラ/タブの選択 | 0.6秒 |
| `sfx_open` | ウィンドウ表示 | 1.1秒 |
| `sfx_ok` | 決定 / 成功 | 1.7秒 |
| `sfx_great` | 大成功 | 3秒 |
| `sfx_fail` | 失敗 | 1.6秒 |
| `sfx_live` | ライブ結果 | 4秒 |
| `sfx_start` | ゲーム開始 | 2.6秒 |
| `sfx_burst` | 炎上 | 2.3秒 |

効果音 (`sfx_*.wav`) は `node tools/make_sfx.js` で生成したオリジナル音源です (外部素材なし)。作り直したいときは同コマンドを再実行、
別の音に差し替えたいときは同じ名前で mp3 等を置いてください。無いものは内蔵の簡易合成音で鳴ります。

## Suno プロンプト (Style of Music 欄に貼る。Instrumental をON)

共通のコツ: **Instrumental ON**。ループ向きに、冒頭と終わりが自然な部分を選ぶ。終わりが余韻で消える場合は Audacity 等で末尾をカットしてください。

- **bgm_title**: `J-pop idol game title theme, bright and hopeful, sparkling synth, piano arpeggio, uplifting 128 bpm, kawaii future bass, instrumental, seamless loop, no vocals, no fade out`
- **bgm_main**: `cozy light J-pop instrumental for a management sim game, relaxed 100 bpm, soft electric piano, clean guitar, gentle drums, cute pizzicato strings, warm and focused, loopable, no vocals`
- **bgm_event**: `short suspenseful but cute game event music, curious and slightly tense, marimba and pizzicato, soft synth pad, 90 bpm, instrumental, loopable, no vocals`
- **bgm_live**: `energetic idol live concert opening, anime idol pop rock instrumental, driving drums, bright synth lead, electric guitar, hype and exciting, 160 bpm, big chorus feel, no vocals`
- **bgm_ending_good**: `emotional triumphant J-pop ending theme, piano and strings swelling, warm and tearful joy, hopeful final scene, 90 bpm, instrumental, no vocals`
- **bgm_ending_sad**: `melancholic quiet piano ballad, wistful and bittersweet, soft strings, slow 70 bpm, rainy evening mood, instrumental, no vocals`

## 注意
- Suno の生成物は利用規約 (商用利用は有料プランの条件) を確認してください。公開ビルドに入れる曲は商用利用できるプランで作ったものだけに。
- 効果音は Suno が苦手なので、無料素材サイトの利用が手軽です。
