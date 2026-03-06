# Technology Stack

## Architecture

- **Vanilla Frontend**: ライブラリなしの純粋なHTML/CSS/JavaScriptで構成されたクライアントサイド・アプリケーション。
- **Class-based Logic**: ゲームのロジックを `CodeBreakerGame` クラスに集約。

## Core Technologies

- **Language**: JavaScript (ES6+)
- **UI**: HTML5, CSS3
- **Runtime**: Web Browser

## Key Libraries

- **None**: 外部依存関係なし。

## Development Standards

### Type Safety
- TypeScriptを使用せず、JSDocや明快な命名により可読性を維持。

### Code Quality
- クラスベースの構成による役割の明確化。
- `DOMContentLoaded` イベントによるエントリポイント。

### Testing
- 開発時、ブラウザコンソールへの正解出力によるデバッグ。

## Development Environment

### Required Tools
- Web Browser

### Common Commands
```bash
# 実行: index.htmlをブラウザで開く
```

## Key Technical Decisions

- **DOM依存**: 状態管理を直接DOMとクラス内プロパティで行い、シンプルさを重視。
- **グリッドレイアウト**: CSS Grid を用いて3x3のゲーム盤面と履歴のヒント情報を制御。

---
_Document standards and patterns, not every dependency_
