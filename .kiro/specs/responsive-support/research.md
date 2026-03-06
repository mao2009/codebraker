# Research & Design Decisions

---
**Purpose**: Capture discovery findings, architectural investigations, and rationale that inform the technical design.

**Usage**:
- Log research activities and outcomes during the discovery phase.
- Document design decision trade-offs that are too detailed for `design.md`.
- Provide references and evidence for future audits or reuse.
---

## Summary
- **Feature**: `responsive-support`
- **Discovery Scope**: Extension (Adding responsive design to an existing game)
- **Key Findings**:
  - メインレイアウトは `flex-direction: row` で固定されており、モバイルでは履歴が隠れる原因となっている。
  - ゲーム盤面と履歴盤面の両方で CSS Grid が使用されており、固定ピクセル指定（`px`）が多用されているため、画面幅に応じた調整が必要。
  - メディアクエリ（`@media`）が現在存在しないため、新規導入が必要。

## Research Log

### 現在のレイアウト分析
- **Context**: スマホで履歴が見えない原因の特定。
- **Findings**:
  - `.container` が `max-width: 1200px` を持っている。
  - `.main-content` が `display: flex` であり、デフォルトの `row` 方向で要素を並べている。
  - ゲーム盤面は `80px + (60px * 3) = 260px` 以上の幅を必要とする。
  - 履歴セクションも同様に `flex: 1` で並んでいるため、モバイル（375px程度）では横並びは不可能。
- **Implications**: 768px以下のブレークポイントで `flex-direction: column` への切り替えが必須。

### タッチターゲットの検討
- **Context**: モバイルでの操作性向上。
- **Findings**:
  - 現在のセルサイズは `60px x 60px` であり、モバイルのタップターゲット（一般に44px以上）としては十分。
  - しかし、星アイコン（★）が左上に絶対配置されており、入力時に邪魔になる可能性がある。
- **Implications**: モバイル表示時は星アイコンの位置やサイズを微調整し、誤タップを防ぐ。

## Architecture Pattern Evaluation

| Option | Description | Strengths | Risks / Limitations | Notes |
|--------|-------------|-----------|---------------------|-------|
| Mobile First | 全てのスタイルをモバイル向けに書き直し、デスクトップを拡張する | 最もクリーンなコード | 既存コードの全面書き換えが必要 | 既存コードがデスクトップ向けのため今回は不採用 |
| Desktop First (with Media Queries) | 既存のスタイルを維持し、メディアクエリでモバイル向けに上書きする | 最小限の変更で済む、確実性が高い | スタイルが重複しやすい | **今回の選択肢**。既存の盤面ロジックを崩さず、レイアウトのみを変更する。 |

## Design Decisions

### Decision: ブレークポイントの選定
- **Context**: どの画面幅でレイアウトを切り替えるか。
- **Selected Approach**: `768px` を基準とする。
- **Rationale**: 一般的なタブレットとデスクトップの境界であり、履歴とメインを横並びにするのに十分な幅がなくなる境界。

### Decision: レイアウトの切り替え方法
- **Context**: メインセクションと履歴セクションの配置。
- **Selected Approach**: `.main-content` の `flex-direction` を `column` に変更。
- **Rationale**: 最小限のCSS変更で、HTML構造を変えずに目的を達成できる。

## Risks & Mitigations
- キーボード表示によるレイアウト崩れ — `vh` 単位の使用を避け、コンテンツが隠れないよう適切なスクロールを許可する。
- 履歴データの増加によるパフォーマンス低下 — モバイルでは履歴が縦に長く並ぶため、履歴セクションに `max-height` を設定し、セクション内スクロールを維持する。

## References
- [MDN: Using media queries](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries)
- [Web.dev: Accessible tap targets](https://web.dev/accessible-tap-targets/)
