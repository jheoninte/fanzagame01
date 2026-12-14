/* build 0.1.0 2026-12-14 */
/* Streamer Manager MVP - core logic (browser + node 共用)
 * 全ての数値は CFG / COMMANDS / EVENTS に集約。UI は preview()/act() の結果を表示するだけ。
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Core = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // ゲームモード別の設定 (期間・ライブ週・目標登録者・ライブ規模)
  const MODES = {
    short: { id: 'short', name: '12週', weeks: 12, liveWeeks: [4, 8, 12], targets: { 4: 1300, 8: 4000, 12: 9500 },
      stageNames: { 4: 'ミニ配信イベント', 8: 'オフラインイベント', 12: '大規模ライブ' },
      stageMul: [1, 1.8, 3.0], legendSubs: 14000, duoLove: 75, recentWindow: 4, desc: 'ライブ3回。手早く遊べる標準モード。' },
    long: { id: 'long', name: '24週', weeks: 24, liveWeeks: [4, 8, 12, 16, 20, 24], targets: { 4: 1300, 8: 3500, 12: 7500, 16: 13000, 20: 21000, 24: 32000 },
      stageNames: { 4: 'ミニ配信イベント', 8: 'オフラインイベント', 12: 'ホールライブ', 16: '全国ツアー', 20: 'アリーナ公演', 24: 'ドーム公演' },
      stageMul: [1, 1.6, 2.4, 3.4, 4.6, 6.0], legendSubs: 60000, duoLove: 92, recentWindow: 8, desc: 'ライブ6回。育成も期待値管理もじっくり楽しむ長編モード。' },
  };
  const modeOf = s => MODES[(s && s.mode)] || MODES.short;

  const CFG = {
    tankMax: 800,
    lessonBase: 95,
    fanScale: 1.7,
    liveScale: 3.0,
    startSubs: 100,
    startMoney: 30000,
  };

  // 全員20歳以上の架空の人物。mods でキャラ固有のクセを表現。
  // lesson:{能力:倍率,all:倍率} / streamFan:{能力:倍率} / fan / tankGain / burst / ment(メンタル消費) / stam(体力消費) / love(親密度の上がりやすさ)
  const CHARS = {
    kotoha: { id: 'kotoha', name: '水無瀬ことは', short: 'ことは', age: 24, unlock: null,
      tagline: '元事務職OL。思い切って配信者に転身した新人。',
      abil: { talk: 180, game: 200, song: 150, visual: 170, charm: 190 }, happy: 40,
      traits: [{ name: 'バランス型', desc: '癖がなく扱いやすい。' }], mods: {} },
    ren: { id: 'ren', name: '星乃れん', short: 'れん', age: 22, unlock: 'kotoha',
      tagline: '大学4年生。歌が武器だが、緊張しやすい繊細タイプ。',
      abil: { talk: 130, game: 120, song: 300, visual: 180, charm: 170 }, happy: 35,
      traits: [{ name: '歌姫', desc: 'ボイトレ効果×1.3 / 歌枠のファン獲得×1.25' }, { name: '繊細', desc: 'メンタル消費×1.4' }],
      mods: { lesson: { song: 1.3 }, streamFan: { song: 1.25 }, ment: 1.4 } },
    mio: { id: 'mio', name: '氷川みお', short: 'みお', age: 27, unlock: 'ren',
      tagline: '元プロゲーマー。腕は確かだが人付き合いは不器用。',
      abil: { talk: 150, game: 330, song: 110, visual: 150, charm: 120 }, happy: 30,
      traits: [{ name: '元プロ', desc: 'ゲーム練習×1.25 / 実況のファン獲得×1.2' }, { name: '不器用', desc: '魅力練習×0.8 / 親密度の上昇×0.7' }],
      mods: { lesson: { game: 1.25, charm: 0.8 }, streamFan: { game: 1.2 }, love: 0.7 } },
    chisato: { id: 'chisato', name: '朝比奈ちさと', short: 'ちさと', age: 26, unlock: 'mio',
      tagline: '元アパレル店員。華があり、バズりやすいが炎上しやすい。',
      abil: { talk: 160, game: 100, song: 120, visual: 260, charm: 220 }, happy: 40,
      traits: [{ name: '華やか', desc: 'ビジュアル・魅力練習×1.15 / ファン獲得×1.05' }, { name: '話題体質', desc: '期待値の上昇×1.3 / 炎上確率×1.6' }],
      mods: { lesson: { visual: 1.15, charm: 1.15 }, fan: 1.05, tankGain: 1.3, burst: 1.6 } },
  };
  const CHAR_IDS = Object.keys(CHARS);
  const charOf = s => CHARS[s.charId || 'kotoha'];
  const modOf = (s, k, sub) => { const m = charOf(s).mods[k]; if (m == null) return 1; return sub ? (m[sub] || 1) : m; };
  const fmt = (s, t) => (t || '').replace(/\{n\}/g, charOf(s).short);

  const ABILITIES = {
    talk: { name: 'トーク', icon: '💬' },
    game: { name: 'ゲーム', icon: '🎮' },
    song: { name: '歌', icon: '🎤' },
    visual: { name: 'ビジュアル', icon: '✨' },
    charm: { name: '魅力', icon: '💗' },
  };
  const ABIL_KEYS = Object.keys(ABILITIES);
  const RANKS = [
    ['S', 900], ['A', 750], ['B', 600], ['C', 450], ['D', 300], ['E', 150], ['F', 0],
  ];
  function rankOf(v) {
    for (const [r, t] of RANKS) if (v >= t) return r;
    return 'F';
  }

  // 期待値タンク: 溜めるほど倍率UP、ただし炎上リスク
  const TANK_TIERS = [
    { min: 0, name: '静か', mult: 1.0 },
    { min: 100, name: 'ざわつき', mult: 1.5 },
    { min: 250, name: '盛り上がり', mult: 2.5 },
    { min: 450, name: '熱狂', mult: 4.0 },
    { min: 650, name: '伝説前夜', mult: 5.0 },
  ];
  function tankTier(t) {
    let r = TANK_TIERS[0];
    for (const x of TANK_TIERS) if (t >= x.min) r = x;
    return r;
  }
  function tankLiveBonus(t) { return (tankTier(t).mult - 1) / 4 * 2.0; } // 最大 +200%
  function burstChance(t, s) {
    if (t < 250) return 0;
    return Math.min(0.75, (t - 250) / 800 * 0.8 * (s ? modOf(s, 'burst') : 1));
  }

  // 強度
  const INTENS = {
    normal: { name: 'ふつう', gain: 1.0, stam: 1.0, fail: 0 },
    full: { name: '全力', gain: 1.4, stam: 1.5, fail: 0.05 },
    risky: { name: 'ハイリスク×2', gain: 1.9, stam: 2.0, fail: 0.4 },
  };

  // 卒業生カード (パッシブ)
  const CARDS = {
    senpai: { name: '先輩配信者・桐生ミレイ', desc: 'ゲーム練習の効果 ×1.3', lesson: { game: 1.3 } },
    manager: { name: '敏腕マネ・宇佐美', desc: '配信収入 ×1.5 / 魅力練習 ×1.1', income: 1.5, lesson: { charm: 1.1 } },
    grad_kotoha: { name: '卒業生・水無瀬ことは', desc: '全練習 ×1.1 / ファン獲得 ×1.1', lesson: { all: 1.1 }, fan: 1.1 },
    grad_ren: { name: '卒業生・星乃れん', desc: 'ボイトレ ×1.3 / 見た目磨き ×1.1', lesson: { song: 1.3, visual: 1.1 } },
    grad_mio: { name: '卒業生・氷川みお', desc: 'ゲーム練習 ×1.3 / 配信収入 ×1.25', lesson: { game: 1.3 }, income: 1.25 },
    grad_chisato: { name: '卒業生・朝比奈ちさと', desc: '魅力・見た目 ×1.2 / ファン獲得 ×1.15', lesson: { charm: 1.2, visual: 1.2 }, fan: 1.15 },
  };
  const STARTER_CARDS = ['senpai', 'manager'];

  const COMMANDS = {
    lesson_talk: { group: 'lesson', type: 'lesson', name: 'トーク練習', icon: '💬', abil: 'talk', sub: { charm: 0.25 }, stam: 14, ment: 2, tank: 15 },
    lesson_game: { group: 'lesson', type: 'lesson', name: 'ゲーム練習', icon: '🎮', abil: 'game', sub: { talk: 0.2 }, stam: 16, ment: 3, tank: 15 },
    lesson_song: { group: 'lesson', type: 'lesson', name: 'ボイトレ', icon: '🎤', abil: 'song', sub: { charm: 0.2 }, stam: 16, ment: 2, tank: 15 },
    lesson_visual: { group: 'lesson', type: 'lesson', name: '見た目・機材磨き', icon: '✨', abil: 'visual', sub: { charm: 0.25 }, stam: 12, ment: 1, tank: 20 },
    lesson_charm: { group: 'lesson', type: 'lesson', name: '魅力レッスン', icon: '💗', abil: 'charm', sub: { talk: 0.2, visual: 0.1 }, stam: 12, ment: 2, tank: 25 },

    stream_talk: { group: 'stream', type: 'stream', name: '雑談配信', icon: '💬', key: 'talk', fanMul: 1.0, risk: 0, stam: 10, ment: 6, tank: 10, greatMul: 2 },
    stream_game: { group: 'stream', type: 'stream', name: 'ゲーム実況', icon: '🎮', key: 'game', fanMul: 1.15, risk: 0.03, stam: 12, ment: 6, tank: 10, greatMul: 2 },
    stream_song: { group: 'stream', type: 'stream', name: '歌枠', icon: '🎤', key: 'song', fanMul: 1.1, risk: 0.03, stam: 12, ment: 5, tank: 10, greatMul: 2 },
    stream_bold: { group: 'stream', type: 'stream', name: 'ちょっと攻めた企画', icon: '🔥', key: 'charm', fanMul: 1.6, risk: 0.15, stam: 12, ment: 12, tank: 45, greatMul: 3 },

    rest: { group: 'other', type: 'rest', name: 'お休み', icon: '🌙', d: { stamina: +50, mental: +10 } },
    care: { group: 'other', type: 'care', name: 'ケア（クールダウン）', icon: '🍵', cost: 3000, d: { stamina: +10, mental: +25, happy: +10, love: +3, tank: -60 } },
    meet: { group: 'other', type: 'meet', name: '交流（ごはん・おでかけ）', icon: '🍽️', cost: 2000, d: { stamina: -8, happy: +8, love: +8, tank: +120 } },
  };

  // ---------- util ----------
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function rand(s) {
    s.seed = (s.seed + 0x6D2B79F5) >>> 0;
    let t = s.seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  function pick(s, arr) { return arr[Math.floor(rand(s) * arr.length)]; }

  // ---------- state ----------
  function newGame(seed, cardIds, charId, modeId) {
    const ch = CHARS[charId] || CHARS.kotoha;
    return {
      seed: (seed >>> 0) || 1,
      charId: ch.id,
      mode: MODES[modeId] ? modeId : 'short',
      week: 1,
      money: CFG.startMoney,
      stamina: 100, mental: 100, happy: ch.happy, love: 0, tank: 0,
      subs: CFG.startSubs,
      abil: Object.assign({}, ch.abil),
      cards: (cardIds && cardIds.length ? cardIds : STARTER_CARDS).slice(0, 2),
      seenEvents: [], lastEvent: null, bursts: 0,
      history: [],
      over: null,
    };
  }
  function snapshot(s) {
    return { subs: s.subs, money: s.money, stamina: s.stamina, mental: s.mental, happy: s.happy, love: s.love, tank: s.tank, abil: Object.assign({}, s.abil) };
  }
  function diff(a, b) {
    const d = {};
    for (const k of ['subs', 'money', 'stamina', 'mental', 'happy', 'love', 'tank']) if (b[k] !== a[k]) d[k] = b[k] - a[k];
    for (const k of ABIL_KEYS) if (b.abil[k] !== a.abil[k]) d[k] = b.abil[k] - a.abil[k];
    return d;
  }
  function clampState(s) {
    s.stamina = clamp(s.stamina, 0, 100);
    s.mental = clamp(s.mental, 0, 100);
    s.happy = clamp(s.happy, 0, 100);
    s.love = clamp(s.love, 0, 100);
    s.tank = clamp(s.tank, 0, CFG.tankMax);
    s.money = Math.max(0, s.money);
    s.subs = Math.max(0, Math.round(s.subs));
    for (const k of ABIL_KEYS) s.abil[k] = clamp(Math.round(s.abil[k]), 0, 1000);
  }

  // ---------- modifiers ----------
  function condition(s) {
    if (s.happy >= 70 && s.mental >= 60) return { name: '調子◎', mult: 1.25 };
    if (s.mental < 30) return { name: '不調', mult: 0.7 };
    return { name: '普通', mult: 1.0 };
  }
  function cardLessonMul(s, abil) {
    let m = 1;
    for (const id of s.cards) {
      const l = CARDS[id].lesson || {};
      if (l.all) m *= l.all;
      if (l[abil]) m *= l[abil];
    }
    return m;
  }
  function cardFanMul(s) { return s.cards.reduce((m, id) => m * (CARDS[id].fan || 1), 1); }
  function cardIncomeMul(s) { return s.cards.reduce((m, id) => m * (CARDS[id].income || 1), 1); }
  const dim = v => clamp(1.15 - v / 1000, 0.3, 1.1);
  const staminaFail = s => (s.stamina >= 55 ? 0 : (55 - s.stamina) / 55 * 0.6);

  // ---------- preview / act ----------
  function preview(s, id, intenId) {
    const c = COMMANDS[id];
    const fixed = c.type === 'rest' || c.type === 'care' || c.type === 'meet';
    const I = INTENS[fixed ? 'normal' : (intenId || 'normal')];
    const cond = condition(s);
    const p = { id, name: c.name, type: c.type, inten: fixed ? 'normal' : (intenId || 'normal'), affordable: true, reason: '',
      gains: {}, fans: 0, income: 0, d: {}, failRate: 0, greatRate: 0, condName: cond.name };

    if (c.cost && s.money < c.cost) { p.affordable = false; p.reason = '資金不足'; }
    if (c.cost) p.d.money = -c.cost;

    if (fixed) {
      Object.assign(p.d, c.d);
      if (p.d.love > 0) p.d.love = Math.round(p.d.love * modOf(s, 'love'));
      if (p.d.tank > 0) p.d.tank = Math.round(p.d.tank * modOf(s, 'tankGain'));
      if (c.cost) p.d.money = -c.cost;
      return p;
    }

    p.d.stamina = -Math.round(c.stam * I.stam * modOf(s, 'stam'));
    p.d.mental = -Math.round(c.ment * modOf(s, 'ment'));
    p.d.tank = Math.round(c.tank * modOf(s, 'tankGain'));
    const sf = staminaFail(s);

    if (c.type === 'lesson') {
      const mult = cond.mult * cardLessonMul(s, c.abil) * modOf(s, 'lesson', c.abil) * modOf(s, 'lesson', 'all') * I.gain;
      p.gains[c.abil] = Math.round(CFG.lessonBase * dim(s.abil[c.abil]) * mult);
      for (const k of Object.keys(c.sub)) {
        p.gains[k] = Math.round(CFG.lessonBase * c.sub[k] * dim(s.abil[k]) * mult);
      }
      p.failRate = clamp(sf + I.fail, 0, 0.85);
      p.greatRate = 0.12 + s.happy / 600;
    } else {
      const power = 0.6 * s.abil[c.key] + 0.4 * s.abil.charm;
      p.fans = Math.round(power * CFG.fanScale * c.fanMul * cond.mult * cardFanMul(s) * modOf(s, 'fan') * modOf(s, 'streamFan', c.key) * I.gain);
      p.income = Math.round((200 + s.subs * 0.35 + p.fans * 0.8) * cardIncomeMul(s));
      const succ = clamp(0.75 + s.abil[c.key] / 1000 * 0.22 - c.risk, 0.3, 0.97);
      p.failRate = clamp(Math.max(1 - succ, sf) + I.fail, 0, 0.85);
      p.greatRate = clamp(0.10 + s.abil[c.key] / 2500, 0, 0.46);
      p.greatMul = c.greatMul;
    }
    return p;
  }

  // fixed=true: 既に予測値に倍率を反映済みのコマンド結果 (イベント効果には未反映なので掛ける)
  function applyDelta(s, d, applied) {
    for (const k of ['stamina', 'mental', 'happy', 'love', 'tank', 'money', 'subs']) {
      if (!d[k]) continue;
      let v = d[k];
      if (!applied && k === 'love' && v > 0) v = Math.round(v * modOf(s, 'love'));
      s[k] += v;
    }
    clampState(s);
  }

  function act(s, id, intenId) {
    const p = preview(s, id, intenId);
    if (!p.affordable) return { error: p.reason };
    const c = COMMANDS[id];
    const before = snapshot(s);
    const r = { id, name: c.name, fail: false, great: false };

    if (c.type === 'lesson' || c.type === 'stream') {
      r.fail = rand(s) < p.failRate;
      r.great = !r.fail && rand(s) < p.greatRate;
      const d = Object.assign({}, p.d);
      if (r.fail) { d.mental = (d.mental || 0) - 8; d.tank = Math.round(d.tank / 2); }
      if (r.great) d.happy = (d.happy || 0) + 3;
      if (c.type === 'lesson') {
        const f = r.fail ? 0.25 : r.great ? 1.5 : 1;
        for (const k of Object.keys(p.gains)) s.abil[k] += p.gains[k] * f;
      } else {
        const f = r.fail ? 0.25 : r.great ? p.greatMul : 1;
        d.subs = Math.round(p.fans * f);
        d.money = Math.round(p.income * (r.fail ? 0.3 : 1));
      }
      applyDelta(s, d, true);
    } else {
      applyDelta(s, p.d, true);
    }
    clampState(s);
    r.delta = diff(before, snapshot(s));
    return r;
  }

  // ---------- events ----------
  const EVENTS = [
    { id: 'collab_invite', title: '先輩からの深夜コラボ誘い', text: '人気配信者・桐生ミレイから「今夜、一緒にやらない？」とDMが届いた。',
      choices: [
        { tag: '応える', label: '乗る！', eff: { subs: 160, love: 5, tank: 70, mental: -8 }, result: '勢いで配信は大盛り上がり。期待値も一気に上がった。' },
        { tag: '受け流す', label: '日程を調整する', eff: { subs: 50, love: 2 }, result: '落ち着いて準備して、小さく成功。' },
        { tag: '断る', label: '今回は見送る', eff: { mental: 5, love: -2 }, result: '少しホッとしたが、チャンスを逃した気もする。' },
      ] },
    { id: 'fan_dm', title: 'ファンからの熱いDM', text: '「ずっと応援してます！」長文の応援メッセージが届いた。',
      choices: [
        { tag: '応える', label: '丁寧に返信する', eff: { happy: 10, subs: 40, tank: 30 }, result: '返信が話題になり、ファンの距離が縮まった。' },
        { tag: '受け流す', label: 'ハートだけ押す', eff: { happy: 3 }, result: '無難に対応した。' },
        { tag: '断る', label: '読まずに閉じる', eff: { happy: -4 }, result: '少し罪悪感が残った。' },
      ] },
    { id: 'gear_trouble', title: '機材トラブル', text: 'マイクが突然ノイズだらけに。配信まであとわずか。',
      choices: [
        { tag: '応える', label: '自腹で買い替える', eff: { money: -5000, mental: 4, abil: { visual: 12 } }, result: '新品で音質アップ。出費は痛いが前向きに。' },
        { tag: '受け流す', label: '応急処置で乗り切る', eff: { mental: -6 }, result: 'なんとかなったが、ひやひやした。' },
        { tag: '断る', label: '今日は中止にする', eff: { subs: -40, mental: 3 }, result: '視聴者は残念がった。' },
      ] },
    { id: 'superchat', title: 'スパチャ祭り', text: '配信中、突然高額のスーパーチャットが連投され始めた！',
      choices: [
        { tag: '応える', label: '全力でお礼配信', eff: { money: 12000, subs: 120, stamina: -15, tank: 40 }, result: '感謝の気持ちが伝わり、さらに盛り上がった。' },
        { tag: '受け流す', label: '軽くお礼を言う', eff: { money: 6000, subs: 40 }, result: '平穏に終わった。' },
        { tag: '断る', label: '次回から上限を設定', eff: { money: 2000, mental: 5 }, result: '健全運営を選んだ。' },
      ] },
    { id: 'clip_viral', title: '切り抜きがバズった', text: '昨日の配信の切り抜きが急に拡散されている。',
      choices: [
        { tag: '応える', label: '便乗して即配信', eff: { subs: 300, stamina: -18, mental: -6, tank: 50 }, result: '流入が大きく増えた。' },
        { tag: '受け流す', label: '様子を見る', eff: { subs: 120 }, result: '自然な増加で落ち着いた。' },
        { tag: '断る', label: '無視して休む', eff: { subs: 40, stamina: 10 }, result: '体力を温存した。' },
      ] },
    { id: 'afterparty', title: '二人きりの打ち上げ', text: '配信が成功した夜、{n}が「少しだけ、話せませんか」と誘ってきた。', minLove: 25,
      choices: [
        { tag: '応える', label: '付き合う', slot: 'afterparty_accept', eff: { love: 12, happy: 12, tank: 80, stamina: -10 }, result: '距離が一気に縮まった夜になった。' },
        { tag: '受け流す', label: 'みんなで打ち上げに変更', eff: { love: 4, happy: 6 }, result: '和やかな時間を過ごした。' },
        { tag: '断る', label: '仕事を理由に帰る', eff: { love: -4, mental: 4 }, result: '{n}は少し寂しそうだった。' },
      ] },
    { id: 'anti_comment', title: 'アンチコメント', text: '配信に心ない言葉が書き込まれ、{n}の表情が曇る。',
      choices: [
        { tag: '応える', label: 'そばで励ます', eff: { mental: 6, love: 6, stamina: -6 }, result: '二人の信頼が深まった。' },
        { tag: '受け流す', label: 'コメントを非表示に', eff: { mental: -4 }, result: '対処はしたが、後味は悪い。' },
        { tag: '断る', label: '気にするなと言う', eff: { mental: -12, love: -3 }, result: '気持ちは救われなかった。' },
      ] },
    { id: 'sleepy', title: '体調不良のサイン', text: '{n}の目の下にクマが出ている。無理をさせすぎたかもしれない。', cond: s => s.stamina < 45,
      choices: [
        { tag: '応える', label: '今すぐ休ませる', eff: { stamina: 25, mental: 8, happy: 4 }, result: '回復して、表情が戻った。' },
        { tag: '受け流す', label: '少しだけ様子を見る', eff: { stamina: 5 }, result: '微妙な回復にとどまった。' },
        { tag: '断る', label: '頑張ってもらう', eff: { stamina: -10, mental: -10, subs: 80 }, result: 'ファンは増えたが、無理が祟った。' },
      ] },
    { id: 'sponsor', title: '企業案件のオファー', text: '企業から商品紹介の案件が届いた。条件は少し厳しい。', minWeek: 3,
      choices: [
        { tag: '応える', label: '全力で受ける', eff: { money: 15000, subs: 90, stamina: -14, mental: -6 }, result: '報酬と露出を得たが、かなり消耗した。' },
        { tag: '受け流す', label: '条件交渉する', eff: { money: 7000, subs: 40 }, result: '無理のない条件でまとまった。' },
        { tag: '断る', label: '丁重に辞退', eff: { mental: 4 }, result: '自分たちのペースを守った。' },
      ] },
    { id: 'accident', title: '放送事故', text: '配信中に画面共有の設定ミスで、見せるつもりのない画面が映ってしまった！',
      choices: [
        { tag: '応える', label: '笑いに変えて謝る', eff: { subs: 140, mental: -6, tank: 40 }, result: '神対応と話題になり、切り抜きが拡散された。' },
        { tag: '受け流す', label: '淡々と謝罪する', eff: { subs: -20, mental: -4 }, result: '大事にはならなかった。' },
        { tag: '断る', label: '配信を切る', eff: { subs: -90, mental: -10 }, result: '憶測を呼び、少し荒れた。' },
      ] },
    { id: 'rival', title: 'ライバル配信者の挑発', text: '同期のライバルが「次のイベント、どっちが上か勝負しよう」と宣戦布告してきた。', minWeek: 3,
      choices: [
        { tag: '応える', label: '受けて立つ', eff: { subs: 120, tank: 90, mental: -8, happy: 4 }, result: '対決企画が話題になり、期待値が高まった。' },
        { tag: '受け流す', label: 'ほどほどに返す', eff: { subs: 30, tank: 20 }, result: '穏やかに流した。' },
        { tag: '断る', label: '相手にしない', eff: { happy: 3, subs: -20 }, result: '大人の対応…だが少し物足りない。' },
      ] },
    { id: 'fan_meeting', title: 'ファンミーティングの打診', text: '小規模なオフ会イベントを開かないか、とファンクラブから提案があった。', minWeek: 4,
      choices: [
        { tag: '応える', label: '開催する', eff: { subs: 200, money: -6000, happy: 10, stamina: -12, love: 3 }, result: 'ファンとの距離が縮まり、結束が強まった。' },
        { tag: '受け流す', label: '配信上で企画する', eff: { subs: 60, happy: 4 }, result: '手軽に実施できた。' },
        { tag: '断る', label: '時期尚早と伝える', eff: { stamina: 6 }, result: '準備に専念することにした。' },
      ] },
    { id: 'birthday', title: '誕生日配信', text: '今日は{n}の誕生日。ファンが盛大に祝ってくれそうだ。', minWeek: 2,
      choices: [
        { tag: '応える', label: 'サプライズを用意する', eff: { money: -3000, happy: 18, love: 8, subs: 110 }, result: '涙ぐむ{n}。最高の誕生日配信になった。' },
        { tag: '受け流す', label: 'ケーキだけ贈る', eff: { happy: 8, love: 3 }, result: '素朴だけど温かい時間になった。' },
        { tag: '断る', label: '特に何もしない', eff: { happy: -6, love: -3 }, result: '{n}は少し寂しそうにしていた。' },
      ] },
    { id: 'fan_art', title: 'ファンアートが届いた', text: '素敵なファンアートがSNSに投稿され、{n}が大喜びしている。',
      choices: [
        { tag: '応える', label: '配信で紹介する', eff: { happy: 10, subs: 70 }, result: 'ファンとの温かい交流が生まれた。' },
        { tag: '受け流す', label: 'いいねだけ押す', eff: { happy: 4 }, result: 'ささやかな喜びを味わった。' },
        { tag: '断る', label: '権利面が心配なので控える', eff: { mental: 2 }, result: '慎重に対応した。' },
      ] },
    { id: 'sns_flame', title: 'SNSで小さな炎上', text: '過去の発言が切り取られ、ちょっとした騒ぎになっている。',
      choices: [
        { tag: '応える', label: '正面から説明配信', eff: { subs: 30, mental: -10, tank: -80, stamina: -8 }, result: '誠実な対応で収まり、熱も冷めた。' },
        { tag: '受け流す', label: '静観する', eff: { subs: -50, tank: -30 }, result: '時間とともに沈静化した。' },
        { tag: '断る', label: '強く反論する', eff: { subs: -120, mental: -12, tank: 50 }, result: '火に油を注いでしまった。' },
      ] },
    { id: 'rainy_day', title: '雨の日の帰り道', text: '帰り際に雨が降ってきた。{n}が傘を忘れたと困っている。', minLove: 15,
      choices: [
        { tag: '応える', label: '傘を差しかける', eff: { love: 7, happy: 6 }, result: '少し照れながら、二人で並んで歩いた。' },
        { tag: '受け流す', label: 'タクシーを呼ぶ', eff: { money: -2000, happy: 3, love: 2 }, result: '無難に解決した。' },
        { tag: '断る', label: 'コンビニで買うよう促す', eff: { love: -2 }, result: '{n}は苦笑いを浮かべた。' },
      ] },
    { id: 'late_night', title: '深夜の相談', text: '配信後の夜、{n}がぽつりと「将来が不安で」と打ち明けてきた。', minLove: 40,
      choices: [
        { tag: '応える', label: '朝まで話を聞く', slot: 'late_night_accept', eff: { love: 10, mental: 12, stamina: -12 }, result: '心の距離が一気に縮まった夜だった。' },
        { tag: '受け流す', label: '「大丈夫」と励ます', eff: { love: 3, mental: 4 }, result: '少しだけ安心した様子だった。' },
        { tag: '断る', label: '明日に回す', eff: { love: -4, mental: -6 }, result: '{n}は黙って俯いてしまった。' },
      ] },
    { id: 'promise', title: '「これからも、そばで」', text: '大きな節目を前に、{n}が真剣な表情で「これからも、一緒に頑張ってくれますか」と尋ねてきた。', minLove: 65,
      choices: [
        { tag: '応える', label: '「もちろん」と約束する', slot: 'promise_accept', eff: { love: 12, happy: 15, mental: 10 }, result: '{n}は嬉しそうに微笑んだ。絆が確かなものになった。' },
        { tag: '受け流す', label: '「まずは目標を達成しよう」', eff: { love: 3, happy: 3 }, result: '前向きな空気のまま、次へ向かう。' },
        { tag: '断る', label: '仕事の関係だと線を引く', eff: { love: -10, mental: -8 }, result: '{n}は静かに頷いた。' },
      ] },
    // ---- 長編 (24週) 専用 ----
    { id: 'slump', title: 'マンネリの壁', minWeek: 13, text: '同じことの繰り返しで、{n}の配信にも新鮮味がなくなってきた。視聴者数が伸び悩んでいる。',
      choices: [
        { tag: '応える', label: '企画を総入れ替えする', eff: { subs: 150, mental: -10, stamina: -10, tank: 40 }, result: '思い切った刷新で、再び熱量が戻ってきた。' },
        { tag: '受け流す', label: '少しだけテコ入れ', eff: { subs: 40, happy: 2 }, result: '小さな工夫で踏みとどまった。' },
        { tag: '断る', label: '今のスタイルを貫く', eff: { subs: -60, happy: -4 }, result: '数字は少し落ちたが、軸は守った。' },
      ] },
    { id: 'tour_offer', title: '全国ツアーの打診', minWeek: 14, text: '大手イベント会社から、地方都市を回る小規模ツアーの打診が届いた。',
      choices: [
        { tag: '応える', label: 'フルで受ける', eff: { subs: 420, money: 8000, stamina: -22, mental: -10, tank: 90 }, result: '各地で熱烈に迎えられ、一気に知名度が上がった。' },
        { tag: '受け流す', label: '数公演だけ参加', eff: { subs: 180, money: 3000, stamina: -8 }, result: '無理のない範囲で成果を出した。' },
        { tag: '断る', label: '配信中心を続ける', eff: { mental: 5, stamina: 6 }, result: '地道に足元を固めることにした。' },
      ] },
    { id: 'junior_advice', title: '後輩からの相談', minWeek: 15, text: '新人の後輩配信者が、{n}に「どうやって続けてるんですか」と相談に来た。',
      choices: [
        { tag: '応える', label: '時間を作って向き合う', eff: { happy: 12, love: 4, stamina: -8, subs: 60 }, result: '後輩の成長を見守る{n}の表情は、頼もしかった。' },
        { tag: '受け流す', label: 'コラボ配信で教える', eff: { subs: 120, happy: 5 }, result: '二人の配信が好評を博した。' },
        { tag: '断る', label: '今は忙しいと断る', eff: { happy: -5, mental: -3 }, result: '少し後味の悪さが残った。' },
      ] },
    // ---- キャラ固有 ----
    { id: 'ren_cover', title: '「歌ってみた」の依頼', chars: ['ren'], text: '人気ボカロPから、新曲のカバーを歌ってほしいと依頼が来た。',
      choices: [
        { tag: '応える', label: '全力で挑戦', eff: { subs: 220, abil: { song: 25 }, mental: -10, tank: 60 }, result: '渾身の歌声が大反響を呼んだ。' },
        { tag: '受け流す', label: 'アレンジして投稿', eff: { subs: 80, abil: { song: 10 } }, result: '自分らしいカバーに仕上がった。' },
        { tag: '断る', label: '練習不足なので見送る', eff: { mental: 5 }, result: '次の機会に備えることにした。' },
      ] },
    { id: 'ren_fright', title: 'ステージ前の震え', chars: ['ren'], text: '大舞台を前に、{n}の手が小刻みに震えている。',
      choices: [
        { tag: '応える', label: '手を握って励ます', eff: { mental: 15, love: 6, stamina: -4 }, result: '深呼吸して、少し落ち着いた。' },
        { tag: '受け流す', label: '好きな曲を一緒に聴く', eff: { mental: 8, happy: 6 }, result: '少し表情が和らいだ。' },
        { tag: '断る', label: '「慣れだよ」と言う', eff: { mental: -10 }, result: '余計に緊張させてしまった。' },
      ] },
    { id: 'mio_tourney', title: '元プロとしての大会招待', chars: ['mio'], text: '往年のライバルから、エキシビション大会への招待状が届いた。',
      choices: [
        { tag: '応える', label: '出場する', eff: { subs: 260, abil: { game: 25 }, stamina: -15, tank: 80 }, result: '圧巻のプレイで会場が沸いた。' },
        { tag: '受け流す', label: 'ゲスト解説だけ引き受ける', eff: { subs: 100, money: 6000 }, result: '落ち着いた立ち回りで評価された。' },
        { tag: '断る', label: '配信者としての道を優先', eff: { mental: 5, happy: 4 }, result: '迷いなく、今の道を選んだ。' },
      ] },
    { id: 'mio_awkward', title: '不器用なお礼', chars: ['mio'], text: '{n}が言葉を探しながら「…その、いつも助かってる」とぼそっと言った。',
      choices: [
        { tag: '応える', label: '「こちらこそ」と返す', eff: { love: 9, happy: 8 }, result: '照れた顔を、初めて見た。' },
        { tag: '受け流す', label: 'うなずくだけにする', eff: { love: 4, happy: 3 }, result: '静かで穏やかな空気が流れた。' },
        { tag: '断る', label: '茶化す', eff: { love: -4, mental: -4 }, result: '{n}はそっぽを向いてしまった。' },
      ] },
    { id: 'chisato_collab', title: 'アパレルブランドのコラボ', chars: ['chisato'], text: '古巣のブランドから、コラボ衣装の企画が持ち込まれた。',
      choices: [
        { tag: '応える', label: '全面的に協力', eff: { subs: 240, money: 12000, abil: { visual: 20 }, tank: 70, stamina: -12 }, result: 'ファッション界隈でも話題になった。' },
        { tag: '受け流す', label: 'ワンポイントだけ', eff: { subs: 90, money: 4000 }, result: '手堅く成果を残した。' },
        { tag: '断る', label: '配信に集中する', eff: { mental: 4 }, result: '地道に積み上げる道を選んだ。' },
      ] },
    { id: 'chisato_viral', title: '勢いで投稿したら…', chars: ['chisato'], text: '{n}が深夜のテンションで投稿した動画が、ものすごい勢いで拡散している。',
      choices: [
        { tag: '応える', label: '便乗して追撃配信', eff: { subs: 320, tank: 110, stamina: -16, mental: -8 }, result: '大バズり。ただし期待値が危険水域に。' },
        { tag: '受け流す', label: '様子を見る', eff: { subs: 130, tank: 40 }, result: '穏やかに増加した。' },
        { tag: '断る', label: '削除させる', eff: { subs: -40, tank: -60, mental: -4 }, result: '騒ぎは収まったが惜しい気持ちも残った。' },
      ] },
  ];

  function drawEvent(s) {
    if (rand(s) > 0.75) return null;
    const recent = s.seenRecent || [];
    const pool = EVENTS.filter(e => !recent.includes(e.id) &&
      (!e.minLove || s.love >= e.minLove) && (!e.minWeek || s.week >= e.minWeek) &&
      (!e.chars || e.chars.includes(s.charId || 'kotoha')) && (!e.cond || e.cond(s)));
    if (!pool.length) return null;
    const e = pick(s, pool);
    s.lastEvent = e.id;
    s.seenRecent = recent.concat(e.id).slice(-modeOf(s).recentWindow); // 直近N件は再出現しない
    return { id: e.id, title: fmt(s, e.title), text: fmt(s, e.text),
      choices: e.choices.map(c => Object.assign({}, c, { label: fmt(s, c.label), result: fmt(s, c.result) })) };
  }
  function chooseEvent(s, ev, idx) {
    const ch = ev.choices[idx];
    const before = snapshot(s);
    const eff = ch.eff || {};
    applyDelta(s, eff, false);
    if (eff.abil) for (const k of Object.keys(eff.abil)) s.abil[k] += eff.abil[k];
    clampState(s);
    const key = ev.id + ':' + idx;
    if (!s.seenEvents.includes(key)) s.seenEvents.push(key);
    return { text: ch.result, slot: ch.slot || null, delta: diff(before, snapshot(s)) };
  }

  // ---------- week end / live ----------
  function runLive(s) {
    const M = modeOf(s);
    const idx = M.liveWeeks.indexOf(s.week);
    const tier = tankTier(s.tank);
    const bonus = tankLiveBonus(s.tank);
    const avg = ABIL_KEYS.reduce((a, k) => a + s.abil[k], 0) / ABIL_KEYS.length;
    const base = avg * CFG.liveScale * M.stageMul[idx] * condition(s).mult * cardFanMul(s) * modOf(s, 'fan');
    const gain = Math.round(base * (1 + bonus));
    const usedTank = s.tank;
    s.subs += gain;
    s.tank = Math.round(s.tank * 0.1);
    const target = M.targets[s.week];
    return { stage: M.stageNames[s.week], tier, bonus, gain, usedTank, target, pass: s.subs >= target, subs: s.subs };
  }

  function finishWeek(s) {
    const M = modeOf(s);
    const rep = { burst: null, passive: 0, live: null, over: null };
    const end = (id, name, text) => ({ id, name, text: fmt(s, text) });
    // 炎上チェック
    if (rand(s) < burstChance(s.tank, s)) {
      const lost = Math.round(s.subs * 0.06);
      s.subs -= lost; s.mental -= 15; s.bursts++;
      rep.burst = { tank: s.tank, lostSubs: lost };
      s.tank = 0;
    }
    clampState(s);
    // 自然増
    rep.passive = Math.round(s.subs * 0.03 * (0.5 + s.happy / 100));
    s.subs += rep.passive;
    // ライブ
    if (M.liveWeeks.includes(s.week)) {
      rep.live = runLive(s);
      if (!rep.live.pass) rep.over = end('midway', '途中卒業', '目標登録者数に届かず、{n}は事務所を去ることになった…');
    }
    clampState(s);
    if (!rep.over && s.mental <= 0) rep.over = end('burnout', '燃え尽き引退', '心が限界を迎え、{n}は配信を辞めてしまった。');
    s.history.push({ week: s.week, subs: s.subs });
    if (!rep.over) {
      if (s.week >= M.weeks) {
        if (s.subs >= M.legendSubs) rep.over = end('legend', '伝説の卒業', '登録者は大台に。最後に{n}から届いた手紙には「マネージャーのおかげです」とあった。');
        else if (s.love >= M.duoLove) rep.over = end('duo', '二人三脚エンド', '独立後も、{n}の隣にはあなたがいた。');
        else rep.over = end('graduate', '卒業', '目標を達成し、{n}は次のステージへ旅立った。');
      } else {
        s.week++;
      }
    }
    if (rep.over) s.over = rep.over;
    return rep;
  }

  function cardFromEnding(over, charId) {
    return over && (over.id === 'legend' || over.id === 'graduate' || over.id === 'duo') ? 'grad_' + (charId || 'kotoha') : null;
  }
  // キャラ解放: 前のキャラでクリア済みなら解放
  function isUnlocked(charId, cleared) {
    const u = CHARS[charId].unlock;
    return !u || !!(cleared && cleared[u]);
  }


  // ---------- 素材スロット一覧 (UI と tools/assets.js が共用) ----------
  // key = assets/ 以下の任意フォルダに置くファイル名 (拡張子なし)。png/webp/jpg/svg/gif = 画像、mp4/webm = 動画。
  const ENDING_IDS = ['legend', 'duo', 'graduate', 'midway', 'burnout'];
  const ENDING_NAMES = { legend: '伝説の卒業', duo: '二人三脚', graduate: '卒業', midway: '途中卒業', burnout: '燃え尽き' };
  function sceneAssetKeys(key, charId) {
    const prefix = { afterparty_accept: 'scene_afterparty_', event_afterparty: 'scene_afterparty_prompt_', late_night_accept: 'scene_late_night_', event_late_night: 'scene_late_night_prompt_', promise_accept: 'scene_promise_', event_promise: 'scene_promise_prompt_', event_fan_art: 'scene_fan_art_', event_rainy_day: 'scene_rainy_day_', event_sleepy: 'scene_sleepy_', event_anti_comment: 'scene_anti_comment_', event_junior_advice: 'scene_junior_advice_', event_slump: 'scene_slump_' }[key];
    return prefix && CHAR_IDS.includes(charId) ? [prefix + charId, key] : [key];
  }
  function listSlots() {
    const L = [];
    const add = (key, group, label, ratio) => L.push({ key, group, label, ratio: ratio || '16:9' });
    CHAR_IDS.forEach(id => {
      const n = CHARS[id].name;
      add('portrait_' + id, '立ち絵', n + ' / 通常', '3:4');
      add('portrait_' + id + '_good', '立ち絵', n + ' / 調子◎ (任意)', '3:4');
      add('portrait_' + id + '_bad', '立ち絵', n + ' / 不調 (任意)', '3:4');
    });
    EVENTS.forEach(e => add('event_' + e.id, 'イベント絵 (任意)', e.title.replace(/{n}/g, 'キャラ') + (e.chars ? ' [' + e.chars.map(c => CHARS[c].short).join(',') + ']' : '')));
    EVENTS.forEach(e => e.choices.forEach(c => { if (c.slot) add(c.slot, '特別演出', e.title.replace(/{n}/g, 'キャラ') + ' ─ ' + c.tag); }));
    CHAR_IDS.forEach(id => add('scene_afterparty_' + id, '特別演出', CHARS[id].name + ' / 打ち上げ (任意)'));
    CHAR_IDS.forEach(id => add('scene_afterparty_prompt_' + id, 'イベント絵 (任意)', CHARS[id].name + ' / 打ち上げの誘い'));
    CHAR_IDS.forEach(id => add('scene_late_night_' + id, '特別演出', CHARS[id].name + ' / 深夜の相談 (任意)'));
    CHAR_IDS.forEach(id => add('scene_late_night_prompt_' + id, 'イベント絵 (任意)', CHARS[id].name + ' / 深夜の相談'));
    CHAR_IDS.forEach(id => add('scene_promise_' + id, '特別演出', CHARS[id].name + ' / 約束 (任意)'));
    CHAR_IDS.forEach(id => add('scene_promise_prompt_' + id, 'イベント絵 (任意)', CHARS[id].name + ' / 約束の問いかけ'));
    CHAR_IDS.forEach(id => add('scene_fan_art_' + id, 'イベント絵 (任意)', CHARS[id].name + ' / ファンアート'));
    CHAR_IDS.forEach(id => add('scene_rainy_day_' + id, 'イベント絵 (任意)', CHARS[id].name + ' / 雨の日の帰り道'));
    CHAR_IDS.forEach(id => add('scene_sleepy_' + id, 'イベント絵 (任意)', CHARS[id].name + ' / 体調不良のサイン'));
    CHAR_IDS.forEach(id => add('scene_anti_comment_' + id, 'イベント絵 (任意)', CHARS[id].name + ' / アンチコメント'));
    CHAR_IDS.forEach(id => add('scene_junior_advice_' + id, 'イベント絵 (任意)', CHARS[id].name + ' / 後輩からの相談'));
    CHAR_IDS.forEach(id => add('scene_slump_' + id, 'イベント絵 (任意)', CHARS[id].name + ' / マンネリの壁'));
    MODES.long.liveWeeks.forEach(w => {
      const a = MODES.short.stageNames[w], b = MODES.long.stageNames[w];
      add('live_' + w, 'ライブ演出 (任意)', (a && a !== b ? a + ' / ' : '') + b + ' (' + w + '週目)');
    });
    CHAR_IDS.forEach(id => ENDING_IDS.forEach(o => add('ending_' + id + '_' + o, 'エンディング', CHARS[id].name + ' / ' + ENDING_NAMES[o])));
    return L;
  }

  // 音声 (assets/audio/<key>.mp3|ogg|wav|m4a)。BGM は任意 (無ければ無音)、SE は任意 (無ければ内蔵の合成音)
  const AUDIO = [
    { key: 'bgm_title', kind: 'BGM', label: 'タイトル / キャラ選択' },
    { key: 'bgm_main', kind: 'BGM', label: '育成パート (通常週)' },
    { key: 'bgm_event', kind: 'BGM', label: 'イベント発生中' },
    { key: 'bgm_live', kind: 'BGM', label: 'ライブ本番' },
    { key: 'bgm_ending_good', kind: 'BGM', label: 'エンディング (伝説/二人三脚/卒業)' },
    { key: 'bgm_ending_sad', kind: 'BGM', label: 'エンディング (中途/燃え尽き)' },
    { key: 'bgm_main_hype', kind: 'BGM', label: '育成パート (ライブ直前の週)' },
    { key: 'bgm_live_final', kind: 'BGM', label: 'ライブ本番 (最終 / 大舞台)' },
    { key: 'bgm_burst', kind: 'BGM', label: '炎上発生' },
    { key: 'bgm_main_kotoha', kind: 'BGM', label: '育成パート (ことは)' },
    { key: 'bgm_main_ren', kind: 'BGM', label: '育成パート (れん)' },
    { key: 'bgm_main_mio', kind: 'BGM', label: '育成パート (みお)' },
    { key: 'bgm_main_chisato', kind: 'BGM', label: '育成パート (ちさと)' },
    { key: 'sfx_tap', kind: 'SE', label: 'ボタン' },
    { key: 'sfx_open', kind: 'SE', label: 'ウィンドウ表示' },
    { key: 'sfx_ok', kind: 'SE', label: '決定 / 成功' },
    { key: 'sfx_great', kind: 'SE', label: '大成功' },
    { key: 'sfx_fail', kind: 'SE', label: '失敗 / 炎上' },
    { key: 'sfx_live', kind: 'SE', label: 'ライブ結果' },
    { key: 'sfx_select', kind: 'SE', label: '選択 (コマンド/キャラ/タブ)' },
    { key: 'sfx_start', kind: 'SE', label: 'ゲーム開始' },
    { key: 'sfx_burst', kind: 'SE', label: '炎上' }
  ];
  return { AUDIO, listSlots, sceneAssetKeys, CFG, MODES, modeOf, CHARS, CHAR_IDS, ABILITIES, ABIL_KEYS, RANKS, rankOf, TANK_TIERS, tankTier, tankLiveBonus, burstChance, INTENS, CARDS, STARTER_CARDS,
    COMMANDS, EVENTS, newGame, preview, act, drawEvent, chooseEvent, finishWeek, condition, cardFromEnding, isUnlocked, fmt, rand, snapshot, diff };
});

;
/* UI. ロジックは core.js、ここは表示と進行のみ */
(function () {
  'use strict';
  const C = window.Core;
  const app = document.getElementById('app');

  // ---------- storage ----------
  const SAVE_KEY = 'streamerMvp.save.v1', META_KEY = 'streamerMvp.meta.v1';
  function load(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }
  function store(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  let meta = load(META_KEY, { cards: [], seen: [], endings: {} });
  let S = null;
  let sel = null;            // {id, inten}
  let tab = 'lesson';
  let busy = false;

  // ---------- 演出 (効果音 / 背景パーティクル) ----------
  const REDUCE = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  let bgmOn = load('streamerMvp.bgm', true), seOn = load('streamerMvp.se', true);
  const audioUrl = n => { const a = AS.audio && AS.audio[n]; return a ? assetUrl(a) : null; };
  // BGM: assets/audio/bgm_<name>.mp3 等 (manifest.audio)。無い曲は何もしない (今の曲を流し続ける)
  const BGM = { name: null, el: null, vol: 0.45 };
  function fade(el, to, ms, done) {
    const from = el.volume, steps = Math.max(1, Math.round(ms / 50));
    let i = 0;
    const id = setInterval(() => {
      i++; el.volume = Math.max(0, Math.min(1, from + (to - from) * i / steps));
      if (i >= steps) { clearInterval(id); if (done) done(); }
    }, 50);
  }
  function startEl(el) { const p = el.play(); if (p && p.catch) p.catch(() => { /* 自動再生ブロック: 最初の操作で再開 */ }); fade(el, BGM.vol, 900); }
  // 候補を優先順に渡し、音源がある最初の曲を流す (どれも無ければ今の曲を継続)
  function bgm(...names) {
    const name = names.find(n => audioUrl('bgm_' + n));
    if (!name || BGM.name === name) return;
    const url = audioUrl('bgm_' + name);
    BGM.name = name;
    const old = BGM.el;
    if (old) fade(old, 0, 700, () => old.pause());
    const el = new Audio(url); el.loop = true; el.volume = 0; BGM.el = el;
    if (bgmOn) startEl(el);
  }
  function setBgm(on) {
    bgmOn = on; store('streamerMvp.bgm', on);
    const el = BGM.el; if (!el) return;
    if (on) startEl(el); else fade(el, 0, 400, () => el.pause());
  }
  function setSe(on) { seOn = on; store('streamerMvp.se', on); }
  const resumeBgm = () => { if (bgmOn && BGM.el && BGM.el.paused && !document.hidden) startEl(BGM.el); };
  document.addEventListener('pointerdown', resumeBgm, true);
  document.addEventListener('keydown', resumeBgm, true);
  document.addEventListener('visibilitychange', () => { if (document.hidden) { if (BGM.el) BGM.el.pause(); } else resumeBgm(); });
  let actx = null;
  const SFX = {};
  function preloadSfx() { Object.keys(AS.audio || {}).filter(k => k.indexOf('sfx_') === 0).forEach(k => { const a = new Audio(assetUrl(AS.audio[k])); a.preload = 'auto'; SFX[k.slice(4)] = a; }); }
  function sfx(kind) {
    if (!seOn) return;
    const url = audioUrl('sfx_' + kind);
    if (url) {
      try {
        const base = SFX[kind] || (SFX[kind] = new Audio(url));
        const a = base.cloneNode(); a.volume = 0.8; const p = a.play(); if (p && p.catch) p.catch(() => {});
      } catch (e) { /* ignore */ }
      return;
    }
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      const seqs = { tap: [[660, .05]], open: [[440, .05], [587, .08]], ok: [[523, .08], [784, .14]],
        great: [[523, .09], [659, .09], [784, .09], [1047, .3]], fail: [[330, .12], [247, .26]], live: [[523, .1], [659, .1], [784, .1], [1047, .12], [1319, .4]],
        select: [[1319, .04], [1760, .07]], start: [[392, .08], [523, .08], [659, .08], [1047, .4]], burst: [[110, .3], [82, .5]] };
      let t = actx.currentTime;
      (seqs[kind] || seqs.tap).forEach(([f, d]) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = kind === 'fail' ? 'triangle' : 'square'; o.frequency.value = f;
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.05, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d);
        o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + d + .02); t += d * .9;
      });
    } catch (e) { /* ignore */ }
  }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('button'); if (b && !b.disabled && b.dataset.sfx !== 'none') sfx(b.matches('.card,.charcard,.tab,.seg button') ? 'select' : 'tap'); }, true);
  function startFx() {
    const cv = document.getElementById('fx');
    if (!cv || REDUCE) return;
    const g = cv.getContext('2d'), P = [], cols = ['255,79,154', '79,214,255', '255,210,74', '170,140,255'];
    let W = 0, H = 0, dpr = 1;
    const resize = () => { dpr = Math.min(2, window.devicePixelRatio || 1); W = cv.width = innerWidth * dpr; H = cv.height = innerHeight * dpr; };
    addEventListener('resize', resize); resize();
    for (let i = 0; i < 44; i++) P.push({ x: Math.random(), y: Math.random(), r: 2 + Math.random() * 8, v: .015 + Math.random() * .05, ph: Math.random() * 6.28, c: cols[i % 4], star: i % 3 === 0 });
    let last = performance.now();
    (function frame(t) {
      requestAnimationFrame(frame);
      const dt = Math.min(64, t - last) / 1000; last = t;
      if (document.hidden) return;
      g.clearRect(0, 0, W, H);
      for (const p of P) {
        p.y -= p.v * dt; if (p.y < -.05) { p.y = 1.05; p.x = Math.random(); }
        const a = .22 + .2 * Math.sin(t / 700 + p.ph), x = (p.x + Math.sin(t / 3000 + p.ph) * .01) * W, y = p.y * H, r = p.r * dpr;
        if (p.star) {
          g.fillStyle = `rgba(${p.c},${a + .2})`; g.beginPath();
          for (let k = 0; k < 8; k++) { const rr = k % 2 ? r * .35 : r * 1.4, an = k * Math.PI / 4; g.lineTo(x + Math.sin(an) * rr, y - Math.cos(an) * rr); }
          g.closePath(); g.fill();
        } else {
          const gr = g.createRadialGradient(x, y, 0, x, y, r * 3);
          gr.addColorStop(0, `rgba(${p.c},${a})`); gr.addColorStop(1, `rgba(${p.c},0)`);
          g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 3, 0, 6.3); g.fill();
        }
      }
    })(last);
  }
  startFx();

  // ---------- helpers ----------
  const NAMES = { subs: '登録者', money: '資金', stamina: '体力', mental: 'メンタル', happy: '幸福', love: '親密度', tank: '期待値' };
  C.ABIL_KEYS.forEach(k => { NAMES[k] = C.ABILITIES[k].name; });
  const yen = n => '¥' + Math.round(n).toLocaleString('ja-JP');
  const num = n => Math.round(n).toLocaleString('ja-JP');
  function deltaChips(d) {
    const keys = Object.keys(d);
    if (!keys.length) return '';
    return '<div class="deltas">' + keys.map(k => {
      const v = d[k], up = v > 0;
      // 期待値と炎上リスクは上がるのが良いとは限らないので中立色
      const cls = (k === 'tank') ? '' : (up ? 'up' : 'down');
      const txt = k === 'money' ? (up ? '+' : '-') + yen(Math.abs(v)) : (up ? '+' : '') + num(v);
      return `<span class="chip ${cls}">${NAMES[k]} ${txt}</span>`;
    }).join('') + '</div>';
  }
  // ---------- assets (素材スロット) ----------
  // assets/manifest.json (node tools/assets.js が生成) を読み、実素材 → 仮素材 → 説明ボックス の順に表示する。
  // manifest が読めない場合 (file:// 直開きなど) は assets/<key>.png を直接探索する。
  const IMG_RE = /\.(png|webp|jpe?g|gif|svg)$/i, VID_RE = /\.(mp4|webm)$/i;
  // 公開ビルド(tools/build.js)では window.PROD=true。開発用の表示(素材スロット画面・説明ボックス)を隠す
  const PROD = !!window.PROD;
  const AS = { manifest: null, audio: {}, debug: !PROD && !!load('streamerMvp.slotdebug', false) };
  async function loadManifest() {
    try {
      const r = await fetch('assets/manifest.json', { cache: 'no-store' });
      if (!r.ok) throw new Error(String(r.status));
      const m = await r.json();
      AS.manifest = { files: m.files || {}, placeholders: m.placeholders || {} }; AS.audio = m.audio || {}; preloadSfx();
    } catch (e) { AS.manifest = null; AS.audio = {}; }
  }
  // keys を先頭から順に探し、実素材があればそれ、無ければ先頭 key の仮素材。manifest 不明なら null
  function resolveAsset(keys) {
    const m = AS.manifest;
    if (!m) return null;
    for (const k of keys) {
      const f = m.files[k] || [];
      const vid = f.find(x => VID_RE.test(x)), img = f.find(x => IMG_RE.test(x));
      if (vid || img) return { kind: 'real', key: k, vid, img };
    }
    const ph = m.placeholders[keys[0]];
    return ph ? { kind: 'ph', key: keys[0], img: ph } : { kind: 'none', key: keys[0] };
  }
  const assetUrl = p => 'assets/' + p.split('/').map(encodeURIComponent).join('/');
  function mediaTag(a) {
    if (a.vid) return `<video src="${assetUrl(a.vid)}" ${a.img ? `poster="${assetUrl(a.img)}"` : ''} autoplay loop muted playsinline></video>`;
    return `<img src="${assetUrl(a.img)}" alt="">`;
  }
  // opts.optional: 素材も仮素材も無ければ何も表示しない (イベント絵・ライブ演出向け)
  function slotHTML(key, opts) {
    if (!key) return '';
    const optional = !!(opts && opts.optional);
    const a = resolveAsset(C.sceneAssetKeys(key, S && S.charId));
    const cap = AS.debug ? `<div class="cap">${key}</div>` : '';
    if (!a) {
      if (optional || PROD) return '';
      const base = 'assets/' + key;
      return `<div class="slot"><span class="ph">【演出スロット: ${key}】<br>${base}.png / .mp4 を置くとここに表示されます</span>` +
        `<img src="${base}.png" alt="" onload="this.parentNode.querySelector('.ph').style.display='none'" onerror="this.remove()"></div>`;
    }
    if (a.kind === 'none') {
      return (optional || PROD) ? '' : `<div class="slot"><span class="ph">【演出スロット: ${key}】<br>assets/ に ${key}.png / .mp4 を置き、node tools/assets.js を実行してください</span>${cap}</div>`;
    }
    return `<div class="slot has ${a.kind}">${mediaTag(a)}${cap}</div>`;
  }
  // 立ち絵: 状態差分 (_good / _bad) があればそれを使い、無ければ通常の立ち絵
  function portraitHTML(s) {
    const ch = C.CHARS[s.charId || 'kotoha'];
    const cond = C.condition(s).name;
    const st = cond === '調子◎' ? '_good' : cond === '不調' ? '_bad' : '';
    const base = 'portrait_' + ch.id;
    const a = resolveAsset(st ? [base + st, base] : [base]);
    const cap = AS.debug ? `<div class="cap">${a ? a.key : base}</div>` : '';
    const label = PROD ? `<span style="font-size:18px;font-weight:700">${ch.name}</span>` : `<span>PORTRAIT SLOT<br>assets/${base}.png</span>`;
    if (a && a.kind !== 'none') return `<div class="portrait has">${mediaTag(a)}${cap}</div>`;
    if (a) return `<div class="portrait">${label}${cap}</div>`;
    return `<div class="portrait">${label}<img src="assets/${base}.png" alt="" onload="this.parentNode.querySelector('span').style.display='none'" onerror="this.remove()"></div>`;
  }
  async function showAssets() {
    for (;;) {
      const slots = C.listSlots(), m = AS.manifest;
      const st = s => (!m ? '?' : (m.files[s.key] || []).length ? 'ok' : m.placeholders[s.key] ? 'ph' : 'ng');
      const groups = {};
      slots.forEach(s => (groups[s.group] = groups[s.group] || []).push(s));
      const have = slots.filter(s => st(s) === 'ok').length;
      const head = m
        ? `配置済み <b>${have} / ${slots.length}</b> スロット (✔配置済み ◐仮素材 ✘なし)`
        : 'manifest が見つかりません。<code>node tools/assets.js</code> を実行してから「再読み込み」を押してください (file:// で開いている場合は直接探索モードで動作します)。';
      const mark = { ok: '✔', ph: '◐', ng: '✘', '?': '？' };
      const html = `<h2>素材スロット</h2>
        <p style="font-size:13px;color:var(--sub)">${head}<br>assets/ 以下の任意のフォルダに「スロットkey.png / .webp / .mp4 など」を置き、<code>node tools/assets.js</code> を実行します。</p>
        <label style="font-size:13px"><input type="checkbox" id="onlyMissing"> 未配置のみ表示</label>
        ${Object.keys(groups).map(g => {
          const arr = groups[g];
          return `<h3 style="margin:14px 0 6px">${g} (${arr.filter(s => st(s) === 'ok').length}/${arr.length})</h3>` +
            arr.map(s => `<div class="arow ${st(s)}"><span class="mk">${mark[st(s)]}</span><span class="al">${s.label}</span><code>${s.key}</code></div>`).join('');
        }).join('')}`;
      const i = await modal(html, [{ label: '再読み込み' }, { label: 'スロット名表示: ' + (AS.debug ? 'ON' : 'OFF') }, { label: '閉じる', primary: true }],
        el => { el.querySelector('#onlyMissing').onchange = e => el.classList.toggle('only-missing', e.target.checked); });
      if (i === 0) { await loadManifest(); continue; }
      if (i === 1) { AS.debug = !AS.debug; store('streamerMvp.slotdebug', AS.debug); continue; }
      break;
    }
  }

  function modal(html, buttons, onMount) {
    return new Promise(res => {
      const el = document.createElement('div');
      el.className = 'modal';
      el.innerHTML = `<div class="box">${html}<div class="acts"></div></div>`;
      const acts = el.querySelector('.acts');
      if (buttons.length > 2) acts.classList.add('many');
      sfx('open');
      buttons.forEach((b, i) => {
        const btn = document.createElement('button');
        btn.className = 'btn' + (b.primary ? ' primary' : '');
        btn.textContent = b.label;
        btn.onclick = () => { el.remove(); res(i); };
        acts.appendChild(btn);
      });
      document.body.appendChild(el);
      if (onMount) onMount(el);
    });
  }
  const ok = (html, label) => modal(html, [{ label: label || 'つぎへ', primary: true }]);

  // ---------- render ----------
  function bar(v, max, cls) {
    return `<div class="bar ${cls}"><i style="width:${Math.max(0, Math.min(100, v / max * 100))}%"></i></div>`;
  }
  const rkHTML = v => { const r = C.rankOf(v); return `<span class="rk" data-r="${r}">${r}</span>`; };
  // 画面差し替え。anim=true のときだけ入場アニメを再生 (コマンド選択などの再描画では再生しない)
  function mount(html, anim) {
    const y = window.scrollY;
    app.classList.remove('enter');
    app.innerHTML = html;
    if (anim) { void app.offsetWidth; app.classList.add('enter'); window.scrollTo(0, 0); } else window.scrollTo(0, y);
  }
  function thumbHTML(id) {
    const a = resolveAsset(['portrait_' + id]);
    if (a && a.kind !== 'none') return mediaTag(a);
    if (!a) return `<img src="assets/portrait_${id}.png" alt="" onerror="this.remove()">`;
    return '';
  }
  let pickChar = 'kotoha';
  let pickMode = load('streamerMvp.mode', 'short');
  function charDetail(id) {
    const ch = C.CHARS[id];
    return `<div class="panel detail">
      <div class="dn">${ch.name} <span class="chip">${ch.age}歳</span></div>
      <div class="dt">${ch.tagline}</div>
      ${ch.traits.map(t => `<div class="cardslot"><b>${t.name}</b>${t.desc}</div>`).join('')}
      <div class="abgrid">
        ${C.ABIL_KEYS.map(k => `<div><span>${C.ABILITIES[k].icon}</span><span>${C.ABILITIES[k].name}</span><span style="margin-left:auto;display:flex;gap:6px;align-items:center">${rkHTML(ch.abil[k])}<b>${ch.abil[k]}</b></span></div>`).join('')}
      </div></div>`;
  }
  function renderTitle(anim = true) {
    const hasSave = !!load(SAVE_KEY, null);
    const owned = [...new Set([...C.STARTER_CARDS, ...meta.cards])];
    meta.cleared = meta.cleared || {};
    if (!C.isUnlocked(pickChar, meta.cleared)) pickChar = 'kotoha';
    mount(`
      <div class="title">
        <div class="logo"><small>STREAMER PRODUCE</small><h1>配信者育成</h1><span class="tagline">新人配信者をトップへ導け</span></div>
        <div class="sect">CHARACTER</div>
        <div class="chargrid">
          ${C.CHAR_IDS.map(id => {
            const ch = C.CHARS[id], un = C.isUnlocked(id, meta.cleared);
            return `<button class="charcard ${pickChar === id ? 'sel' : ''}" data-char="${id}" ${un ? '' : 'disabled'}>
              <div class="thumb">${un ? thumbHTML(id) : ''}<div class="cn"><div class="cname">${un ? ch.name : '？？？'}</div>
              <div class="csub">${un ? ch.age + '歳' : C.CHARS[ch.unlock].short + 'でクリアで解放'}</div></div></div></button>`;
          }).join('')}
        </div>
        ${charDetail(pickChar)}
        <div class="sect">MODE</div>
        <div class="chargrid">
          ${Object.values(C.MODES).map(m => `<button class="charcard mode ${pickMode === m.id ? 'sel' : ''}" data-mode="${m.id}">
            <div class="cname">${m.name}モード</div><div class="csub">${m.desc}</div></button>`).join('')}
        </div>
        <div class="sect">SUPPORT CARD <small>2枚まで</small></div>
        <div class="sc-wrap">
          ${owned.map((id, i) => `<label class="sc"><input type="checkbox" name="card" value="${id}" ${i < 2 ? 'checked' : ''}>
            <div class="cardslot"><b>${C.CARDS[id].name}</b>${C.CARDS[id].desc}</div></label>`).join('')}
        </div>
        <div class="menu">
          <button class="btn primary xl" id="newBtn" data-sfx="none">はじめから</button>
          <div class="row2">
            <button class="btn ghost" id="contBtn" ${hasSave ? '' : 'disabled'}>つづきから</button>
            <button class="btn ghost" id="galBtn">図鑑</button>
            ${PROD ? '' : '<button class="btn ghost" id="assetBtn">素材スロット</button>'}
            <button class="btn ghost" id="bgmBtn">BGM: ${bgmOn ? 'ON' : 'OFF'}</button>
            <button class="btn ghost" id="seBtn">効果音: ${seOn ? 'ON' : 'OFF'}</button>
          </div>
        </div>
        <p class="ver">v${window.BUILD || 'dev'} / データはこのブラウザ内にのみ保存されます</p>
      </div>`, anim);
    bgm('title');
    const boxes = [...app.querySelectorAll('input[name=card]')];
    boxes.forEach(b => b.onchange = () => {
      if (boxes.filter(x => x.checked).length > 2) b.checked = false;
    });
    app.querySelectorAll('.charcard[data-char]').forEach(b => b.onclick = () => { pickChar = b.dataset.char; renderTitle(false); });
    app.querySelectorAll('.charcard[data-mode]').forEach(b => b.onclick = () => { pickMode = b.dataset.mode; store('streamerMvp.mode', pickMode); renderTitle(false); });
    document.getElementById('newBtn').onclick = () => {
      const cards = boxes.filter(x => x.checked).map(x => x.value);
      S = C.newGame((Date.now() & 0x7fffffff) | 1, cards, pickChar, pickMode);
      store(SAVE_KEY, S); sel = null; tab = 'lesson'; sfx('start'); renderGame(true);
    };
    document.getElementById('contBtn').onclick = () => { S = load(SAVE_KEY, null); if (S) { sel = null; sfx('ok'); renderGame(true); } };
    document.getElementById('galBtn').onclick = showGallery;
    document.getElementById('bgmBtn').onclick = () => { setBgm(!bgmOn); renderTitle(false); };
    document.getElementById('seBtn').onclick = () => { setSe(!seOn); renderTitle(false); sfx('ok'); };
    if (!PROD) document.getElementById('assetBtn').onclick = showAssets;
  }

  function renderGame(anim) {
    const s = S, ch = C.CHARS[s.charId || 'kotoha'], cond = C.condition(s), tier = C.tankTier(s.tank);
    const M = C.modeOf(s);
    const nextLive = M.liveWeeks.find(w => w >= s.week);
    const target = M.targets[nextLive];
    const liveNo = M.liveWeeks.indexOf(nextLive) + 1;
    const loveStep = Math.min(5, Math.floor(s.love / 20));
    const hearts = '<span>' + '♥'.repeat(loveStep) + '</span><span class="off">' + '♥'.repeat(5 - loveStep) + '</span>';
    const burst = Math.round(C.burstChance(s.tank, s) * 100);
    const bonus = Math.round(C.tankLiveBonus(s.tank) * 100);
    const condCls = cond.name === '調子◎' ? 'good' : cond.name === '不調' ? 'bad' : '';
    const hot = s.tank / C.CFG.tankMax >= 0.8;

    mount(`
    <header class="hud">
      <div class="week"><small>WEEK</small><b>${s.week}</b><span>/ ${M.weeks}</span></div>
      <div class="goal">
        <div class="gt"><span>次のライブ ${liveNo}/${M.liveWeeks.length}「${M.stageNames[nextLive]}」(${nextLive}週目)</span><span>登録者 <b>${num(s.subs)}</b> / ${num(target)}人</span></div>
        ${bar(s.subs, target, 'pink thick')}
      </div>
      <div class="money"><i class="coin">¥</i>${num(s.money)}</div>
      <button class="btn sm" id="menuBtn">MENU</button>
    </header>
    <main>
      <section class="panel">
        <div class="pwrap">
          ${portraitHTML(s)}
          <div class="nameplate"><span class="nm">${ch.name}</span><span class="cond ${condCls}">${cond.name}</span></div>
        </div>
        <div class="traits">${ch.traits.map(x => `<span class="chip" title="${x.desc}">${x.name}</span>`).join('')}</div>
        <div class="hearts">${hearts}</div>
        <div class="row"><span class="k">親密度</span>${bar(s.love, 100, 'pink')}<span class="v">${s.love}</span></div>
        <div class="row"><span class="k">体力</span>${bar(s.stamina, 100, 'green')}<span class="v">${s.stamina}</span></div>
        <div class="row"><span class="k">メンタル</span>${bar(s.mental, 100, 'blue')}<span class="v">${s.mental}</span></div>
        <div class="row"><span class="k">幸福</span>${bar(s.happy, 100, 'gold')}<span class="v">${s.happy}</span></div>
        <div class="tank ${hot ? 'hot' : ''}">
          <div class="th"><span class="t-name">期待値タンク</span><span class="tv">${s.tank}/${C.CFG.tankMax}</span></div>
          ${bar(s.tank, C.CFG.tankMax, hot ? 'red' : 'gold')}
          <span class="tier">${tier.name} ×${tier.mult.toFixed(1)}</span>
          <div class="tn">ライブ時 +${bonus}% / 炎上リスク ${burst}%/週</div>
        </div>
      </section>
      <section class="center">
        <div class="panel stage" id="stage">
          <span class="tag">MANAGER</span>
          <div>今週は何をする？</div>
          <div class="hint">下のコマンドを選んで「実行」。期待値を溜めるほどライブで爆発しますが、炎上リスクも上がります。</div>
        </div>
        <div class="panel log" id="log"><h3>活動記録</h3>${logHTML()}</div>
      </section>
      <section class="panel">
        <h3>能力</h3>
        ${C.ABIL_KEYS.map(k => `<div class="abil"><span class="ic">${C.ABILITIES[k].icon}</span><span class="nm">${C.ABILITIES[k].name}</span>
          ${rkHTML(s.abil[k])}${bar(s.abil[k], 1000, 'blue')}<span class="av">${s.abil[k]}</span></div>`).join('')}
        <h3 style="margin-top:18px">サポートカード</h3>
        ${s.cards.map(id => `<div class="cardslot"><b>${C.CARDS[id].name}</b>${C.CARDS[id].desc}</div>`).join('')}
      </section>
    </main>
    <section class="dock panel">
      <div class="tabs">
        ${[['lesson', 'レッスン'], ['stream', '配信'], ['other', 'その他']].map(([k, n]) => `<button class="tab ${tab === k ? 'on' : ''}" data-tab="${k}">${n}</button>`).join('')}
      </div>
      <div class="cards">
        ${Object.keys(C.COMMANDS).filter(id => C.COMMANDS[id].group === tab).map(id => cardHTML(id)).join('')}
      </div>
      <div class="preview" id="preview"></div>
    </section>`, anim);

    // ライブ直前の週は hype、それ以外はキャラ別 → 共通の順
    bgm(...(nextLive - s.week === 1 ? ['main_hype'] : []), 'main_' + (s.charId || 'kotoha'), 'main');
    app.querySelectorAll('.tab').forEach(b => b.onclick = () => { tab = b.dataset.tab; sel = null; renderGame(false); });
    app.querySelectorAll('.card').forEach(b => b.onclick = () => { sel = { id: b.dataset.id, inten: (sel && sel.inten) || 'normal' }; renderGame(false); });
    document.getElementById('menuBtn').onclick = async () => {
      const items = [{ k: 'title', label: 'タイトルへ' }, { k: 'gallery', label: '図鑑' }, { k: 'bgm', label: 'BGM: ' + (bgmOn ? 'ON' : 'OFF') }, { k: 'se', label: '効果音: ' + (seOn ? 'ON' : 'OFF') }];
      if (!PROD) items.push({ k: 'assets', label: '素材スロット' });
      items.push({ k: 'close', label: '閉じる', primary: true });
      const k = items[await modal('<h2>MENU</h2>', items)].k;
      if (k === 'title') renderTitle(); else if (k === 'gallery') showGallery();
      else if (k === 'bgm') setBgm(!bgmOn);
      else if (k === 'se') { setSe(!seOn); sfx('ok'); }
      else if (k === 'assets') { await showAssets(); renderGame(false); }
    };
    renderPreview();
  }

  function logHTML() {
    const h = S.history.slice(-6).map(x => `<div>${x.week}週目終了: 登録者 ${num(x.subs)}人</div>`);
    return h.length ? h.reverse().join('') : '<div class="empty">まだ記録はありません</div>';
  }

  function cardHTML(id) {
    const c = C.COMMANDS[id];
    const p = C.preview(S, id, 'normal');
    let sm = '';
    if (c.type === 'lesson') sm = `${C.ABILITIES[c.abil].name} +${p.gains[c.abil]}<br>体力 ${p.d.stamina}`;
    else if (c.type === 'stream') sm = `登録者 約+${num(p.fans)}<br>体力 ${p.d.stamina}`;
    else sm = Object.keys(p.d).map(k => `${NAMES[k]} ${p.d[k] > 0 ? '+' : ''}${p.d[k]}`).join(' / ');
    return `<button class="card ${sel && sel.id === id ? 'sel' : ''}" data-id="${id}" ${p.affordable ? '' : 'disabled'}>
      <span class="ic">${c.icon}</span><span class="nm">${c.name}</span><span class="sm">${sm}</span></button>`;
  }

  function renderPreview() {
    const el = document.getElementById('preview');
    if (!sel) { el.innerHTML = '<span style="color:var(--sub)">コマンドを選ぶと予測値が表示されます</span>'; return; }
    const c = C.COMMANDS[sel.id];
    const fixed = c.type === 'rest' || c.type === 'care' || c.type === 'meet';
    const p = C.preview(S, sel.id, sel.inten);
    const gains = Object.keys(p.gains).map(k => `${C.ABILITIES[k].name} <b class="up">+${p.gains[k]}</b>`).join(' / ');
    const d = Object.keys(p.d).map(k => {
      const v = p.d[k]; const bad = (k === 'tank') ? false : v < 0;
      return `${NAMES[k]} <b class="${k === 'tank' ? '' : (bad ? 'down' : 'up')}">${v > 0 ? '+' : ''}${k === 'money' ? yen(v) : v}</b>`;
    }).join(' / ');
    el.innerHTML = `
      <div class="grow">
        <b>${c.name}</b> <span class="chip">${p.condName}</span><br>
        ${gains ? gains + '<br>' : ''}
        ${p.fans ? `登録者 約<b class="up">+${num(p.fans)}</b> / 収入 約${yen(p.income)}<br>` : ''}
        ${d}<br>
        ${fixed ? '' : `失敗 ${Math.round(p.failRate * 100)}% / 大成功 ${Math.round(p.greatRate * 100)}%` + (S.stamina < 55 ? ' <span class="down">(体力55未満で失敗率UP)</span>' : '')}
      </div>
      ${fixed ? '' : `<div class="seg">${Object.keys(C.INTENS).map(k => `<button data-int="${k}" class="${sel.inten === k ? 'on' : ''}">${C.INTENS[k].name}</button>`).join('')}</div>`}
      <button class="btn primary" id="goBtn" ${p.affordable ? '' : 'disabled'}>${p.affordable ? '実行' : p.reason}</button>`;
    el.querySelectorAll('[data-int]').forEach(b => b.onclick = () => { sel.inten = b.dataset.int; renderPreview(); });
    document.getElementById('goBtn').onclick = playWeek;
  }

  // ---------- gameplay flow ----------
  async function playWeek() {
    if (busy || !sel) return;
    busy = true;
    try {
      const r = C.act(S, sel.id, sel.inten);
      if (r.error) { await ok(`<h2>実行できません</h2><p>${r.error}</p>`, '戻る'); return; }
      const vd = r.great ? ['great', 'GREAT!', '大成功'] : r.fail ? ['fail', 'MISS…', '失敗'] : ['ok', 'SUCCESS', '成功'];
      sfx(r.great ? 'great' : r.fail ? 'fail' : 'ok');
      await ok(`<h2>${r.name}</h2><div class="verdict ${vd[0]}">${vd[1]}<small>${vd[2]}</small></div>${deltaChips(r.delta)}`);

      const ev = C.drawEvent(S);
      if (ev) {
        bgm('event');
        const i = await modal(`<h2>${ev.title}</h2>${slotHTML('event_' + ev.id, { optional: true })}<p>${ev.text}</p>`,
          ev.choices.map((c, n) => ({ label: `【${c.tag}】${c.label}`, primary: n === 0 })));
        const res = C.chooseEvent(S, ev, i);
        meta.seen = [...new Set([...(meta.seen || []), ...S.seenEvents])]; store(META_KEY, meta);
        await ok(`<h2>${ev.title}</h2><p>${res.text}</p>${slotHTML(res.slot)}${deltaChips(res.delta)}`);
      }

      const week = S.week;
      const rep = C.finishWeek(S);
      if (rep.burst) {
        sfx('burst'); bgm('burst');
        await ok(`<h2>🔥 炎上！</h2><p>期待値が溜まりすぎて暴発。タンクは空になり、登録者 -${num(rep.burst.lostSubs)}、メンタル -15。</p>`);
      }
      if (rep.live) {
        { const Mo = C.modeOf(S), i = Mo.liveWeeks.indexOf(week), big = i >= Mo.liveWeeks.length - (Mo.id === 'long' ? 2 : 1); bgm(...(big ? ['live_final'] : []), 'live'); }
        sfx('live');
        const L = rep.live;
        await ok(`<h2>🎆 ${L.stage}</h2>${slotHTML('live_' + week, { optional: true })}
          <p>期待値タンク ${L.usedTank} → <b>${L.tier.name} ×${L.tier.mult.toFixed(1)}</b> (ライブ効果 +${Math.round(L.bonus * 100)}%)</p>
          <p>ライブで登録者 <b class="up">+${num(L.gain)}</b> → 合計 ${num(L.subs)}人 / 目標 ${num(L.target)}人</p>
          <p>${L.pass ? '<b class="badge-great">目標達成！</b>' : '<b class="badge-fail">目標未達…</b>'}</p>`, 'つぎへ');
      }
      if (S.over) { await showEnding(); return; }
      store(SAVE_KEY, S); sel = null; renderGame(true);
    } finally { busy = false; }
  }

  async function showEnding() {
    const o = S.over;
    bgm(['legend', 'duo', 'graduate'].includes(o.id) ? 'ending_good' : 'ending_sad');
    const card = C.cardFromEnding(o, S.charId);
    meta.cleared = meta.cleared || {};
    let extra = '';
    const firstClear = !!card && !meta.cleared[S.charId];
    if (card) meta.cleared[S.charId] = true;
    const next = C.CHAR_IDS.find(id => C.CHARS[id].unlock === S.charId);
    if (card && !meta.cards.includes(card)) { meta.cards.push(card); extra = `<p>🎴 新しいカード「${C.CARDS[card].name}」を獲得！</p>`; }
    meta.endings[o.id] = true; store(META_KEY, meta);
    try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* ignore */ }
    await ok(`<h2>ENDING: ${o.name}</h2><p>${o.text}</p>${slotHTML('ending_' + S.charId + '_' + o.id)}
      ${firstClear && next ?`<p>🔓 新キャラ「${C.CHARS[next].name}」が解放されました！</p>` : ''}<p>最終登録者 ${num(S.subs)}人 / 資金 ${yen(S.money)} / 親密度 ${S.love}</p>${extra}`, 'タイトルへ');
    renderTitle();
  }

  async function showGallery() {
    const seen = new Set(meta.seen || []);
    const rows = [];
    C.EVENTS.forEach(e => e.choices.forEach((c, i) => {
      const got = seen.has(e.id + ':' + i);
      rows.push(`<div class="cardslot"><b>${got ? e.title + ' ─ ' + c.tag : '？？？'}</b>${got ? c.result : '未解放'}${got && c.slot ? '<br><i>演出スロット: ' + c.slot + '</i>' : ''}</div>`);
    }));
    const ends = ['legend', 'duo', 'graduate', 'midway', 'burnout'].map(k => `${meta.endings[k] ? '✔' : '✘'} ${k}`).join(' / ');
    await modal(`<h2>図鑑</h2><p style="font-size:12px;color:var(--sub)">エンディング: ${ends}</p>${rows.join('')}`, [{ label: '閉じる', primary: true }]);
  }

  // 公開ビルドでは年齢確認 (20歳以上) を一度だけ表示
  function ageGate(next) {
    if (load('streamerMvp.age20', false)) return next();
    mount(`<div class="title"><div class="logo"><small>AGE CHECK</small><h1>年齢確認</h1></div>
      <p style="color:var(--sub);line-height:1.9">このゲームには成人向けの表現が含まれる場合があります。<br>20歳以上の方のみご利用いただけます。</p>
      <div class="menu"><button class="btn primary xl" id="ageYes">20歳以上です</button>
      <button class="btn ghost" id="ageNo">20歳未満です</button></div></div>`, true);
    document.getElementById('ageYes').onclick = () => { store('streamerMvp.age20', true); next(); };
    document.getElementById('ageNo').onclick = () => { app.innerHTML = '<div class="title"><p>ご利用いただけません。</p></div>'; };
  }
  loadManifest().then(() => (PROD ? ageGate(renderTitle) : renderTitle()));
})();

