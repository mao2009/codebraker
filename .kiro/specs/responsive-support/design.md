# Technical Design Document: Responsive Support

## Overview
本機能は、既存のコードブレーカーゲームにレスポンシブデザインを導入し、スマートフォンなどのモバイルデバイスでも快適にプレイできるようにするものです。

### Goals
- モバイルデバイス（画面幅768px未満）でゲーム盤面と履歴が適切に表示されること。
- 履歴が画面外に押し出されず、スクロールによって全ての試行結果を確認できること。
- タッチ操作に適したUI要素の調整を行うこと。

### Non-Goals
- ゲームロジック（`script.js` 内の計算アルゴリズムなど）の変更。
- デザインの大幅な刷新（既存のカラー・フォントなどは踏襲する）。

## Architecture

### Existing Architecture Analysis
- **Pattern**: バニラHTML/CSS/JSによるSPA構成。
- **Layout**: CSS Flexbox と CSS Grid を用いたデスクトップファーストなレイアウト。
- **Constraints**: 盤面サイズが固定ピクセル（`px`）で指定されており、極端に狭い画面（320px未満）では表示が崩れる可能性がある。

### Architecture Pattern & Boundary Map
**Selected Pattern**: Desktop-first Responsive Design (via Media Queries)

```mermaid
graph TD
    DesktopView[Desktop View > 768px] -->|flex-direction: row| MainLayout
    MobileView[Mobile View < 768px] -->|flex-direction: column| MainLayout
    MainLayout --> GameSection
    MainLayout --> HistorySection
```

## Technology Stack

| Layer | Choice / Version | Role in Feature | Notes |
|-------|------------------|-----------------|-------|
| Frontend | CSS3 (Media Queries) | レイアウト制御 | `@media` を使用したスタイル上書き |
| UI Patterns | CSS Flexbox | コンテナ配置 | `column` への切り替え |
| UI Patterns | CSS Grid | 盤面配置 | 位置調整と中央寄せ |

## Requirements Traceability

| Requirement | Summary | Components | Interfaces | Flows |
|-------------|---------|------------|------------|-------|
| 1.1 | flex-direction の column 切り替え | CSS (`.main-content`) | N/A | Layout Flow |
| 1.2 | セクション間の余白調整 | CSS (`.game-section`, `.history-section`) | N/A | Layout Flow |
| 1.3 | コンテナパディング調整 | CSS (`.container`, `body`) | N/A | Layout Flow |
| 2.1 | 履歴グリッドの中央寄せ | CSS (`.history-grid-container`) | N/A | History Display |
| 2.2 | モバイル向けフォントサイズ | CSS (`.history-cell`, `.col-hint`) | N/A | History Display |
| 2.3 | スクロールアクセス確保 | CSS (`.history-section`) | N/A | History Display |
| 3.1 | セルサイズの維持・調整 | CSS (`.cell`) | N/A | Interaction Flow |
| 3.2 | ロックアイコン（★）の調整 | CSS (`.star`) | N/A | Interaction Flow |

## Components and Interfaces

### UI Layout Components (CSS)

#### `.main-content` (Flex Container)
- **Intent**: メインゲーム盤面と履歴セクションの配置を制御。
- **Requirements**: 1.1
- **Decisions**: 768px未満で `flex-direction: column` に変更。

#### `.grid-container` & `.history-grid-container` (Grid Layout)
- **Intent**: ゲーム盤面および履歴の3x3グリッドとヒントの配置。
- **Requirements**: 2.1
- **Decisions**: モバイル環境での中央寄せを強化（`justify-content: center` の再確認と必要に応じた調整）。

#### `.cell` & `.star` (Interactive Elements)
- **Intent**: 数字入力とロック機能のUI。
- **Requirements**: 3.1, 3.2
- **Decisions**: ロックアイコンが数字入力領域と過度に重ならないよう、パディングやサイズを微調整。

## Error Handling

### Error Strategy
- **CSS Fallback**: ブラウザがメディアクエリを解釈できない場合でも、既存のデスクトップレイアウトが表示されることを保証（プログレッシブ・エンハンスメント）。

## Testing Strategy
- **Device Emulation Tests**: Chrome DevToolsを使用して、iPhone SE (320px), iPhone 12 Pro (390px), iPad (768px) でのレイアウト確認。
- **Visual Validation**: 履歴が10件以上溜まった際のスクロール動作確認。
- **Interaction Tests**: モバイルエミュレーション環境での数字入力と★のクリック（タップ）感の確認。
