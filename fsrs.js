// fsrs.js — FSRS-6(Free Spaced Repetition Scheduler)のクライアントサイド実装
// 公式パラメータ・数式は open-spaced-repetition/ts-fsrs (FSRS-6) に準拠。
// このアプリは1日単位でしか復習セッションを区切らないため、同日内の
// 短期学習ステップ(short-term stability, w17/w18)は使わない
// long-term-only構成(ts-fsrsのenable_short_term:falseと等価)で実装している。
window.FSRS = (function(){
  "use strict";

  const W = [
    0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722,
    0.1666, 0.796, 1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425,
    0.0912, 0.0658, 0.1542,
  ];
  const REQUEST_RETENTION = 0.9; // 目標保持率90%
  const MAX_INTERVAL_DAYS = 60;  // 試験対策アプリのため無期限放置は避ける
  const S_MIN = 0.001;
  const S_MAX = 36500.0;

  const DECAY = -W[20];
  const FACTOR = Math.exp(Math.log(0.9) / DECAY) - 1.0;
  const INTERVAL_MODIFIER = (Math.pow(REQUEST_RETENTION, 1 / DECAY) - 1) / FACTOR;

  function clamp(v, min, max){ return Math.min(Math.max(v, min), max); }

  // R(t,S) = (1 + FACTOR × t/S)^DECAY
  function forgettingCurve(elapsedDays, stability){
    return Math.pow(1 + (FACTOR * elapsedDays) / stability, DECAY);
  }

  // S0(G) = w[G-1]
  function initStability(g){
    return Math.max(W[g-1], 0.1);
  }

  // D0(G) = w4 - e^((G-1)*w5) + 1、[1,10]にクランプ
  function initDifficulty(g){
    return clamp(W[4] - Math.exp((g-1) * W[5]) + 1, 1, 10);
  }

  function linearDamping(deltaD, oldD){
    return (deltaD * (10 - oldD)) / 9;
  }

  function meanReversion(init, current){
    return W[7] * init + (1 - W[7]) * current;
  }

  // D' = mean_reversion(D0(Easy), D + linear_damping(-w6*(G-3), D))、[1,10]にクランプ
  function nextDifficulty(d, g){
    const deltaD = -W[6] * (g - 3);
    const nextD = d + linearDamping(deltaD, d);
    return clamp(meanReversion(initDifficulty(4), nextD), 1, 10);
  }

  // 想起成功時の安定度更新
  function nextRecallStability(d, s, r, g){
    const hardPenalty = g === 2 ? W[15] : 1;
    const easyBonus = g === 4 ? W[16] : 1;
    const value = s * (1 +
      Math.exp(W[8]) *
      (11 - d) *
      Math.pow(s, -W[9]) *
      (Math.exp((1 - r) * W[10]) - 1) *
      hardPenalty * easyBonus);
    return clamp(value, S_MIN, S_MAX);
  }

  // 想起失敗(Again)時の安定度更新
  function nextForgetStability(d, s, r){
    const value = W[11] *
      Math.pow(d, -W[12]) *
      (Math.pow(s + 1, W[13]) - 1) *
      Math.exp((1 - r) * W[14]);
    return clamp(value, S_MIN, S_MAX);
  }

  /**
   * 次の状態を計算する。
   * @param {{difficulty:number, stability:number}|null} memory 現在の記憶状態。初回はnull。
   * @param {number} elapsedDays 前回レビューからの経過日数(整数、初回は無視)。
   * @param {number} g 評価: 1=わからなかった(Again) 2=あやふや(Hard) 3=できた(Good)
   * @return {{difficulty:number, stability:number}}
   */
  function nextState(memory, elapsedDays, g){
    if(!memory){
      return { difficulty: initDifficulty(g), stability: initStability(g) };
    }
    const { difficulty: d, stability: s } = memory;
    const r = forgettingCurve(Math.max(0, elapsedDays), s);
    const newS = g === 1 ? nextForgetStability(d, s, r) : nextRecallStability(d, s, r, g);
    const newD = nextDifficulty(d, g);
    return { difficulty: newD, stability: newS };
  }

  // 目標保持率90%を維持できる次回レビューまでの日数(整数、下限1日・上限MAX_INTERVAL_DAYS)
  function nextIntervalDays(stability){
    const days = Math.round(stability * INTERVAL_MODIFIER);
    return clamp(days, 1, MAX_INTERVAL_DAYS);
  }

  return { nextState, nextIntervalDays, forgettingCurve, REQUEST_RETENTION, MAX_INTERVAL_DAYS };
})();
