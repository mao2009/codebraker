# Project Structure

## Organization Philosophy

- **Single-Page Application (SPA) - Monolith-ish**: 小規模プロジェクトのため、HTML, CSS, JS 各1ファイルに役割を集約。

## Directory Patterns

### Core Files
**Location**: `/`  
**Purpose**: アプリケーションの動作に必要なすべてのソースファイル。
**Example**: `index.html`, `script.js`, `style.css`

### Metadata
**Location**: `/.kiro/`  
**Purpose**: Kiroシステムやプロジェクトの永続的な知識、仕様などを管理。
**Example**: `/.kiro/steering/`, `/.kiro/specs/`

## Naming Conventions

- **Files**: kebab-case (`script.js`, `style.css`)
- **Classes**: PascalCase (`CodeBreakerGame`)
- **Functions**: camelCase (`generateAnswer`, `checkWin`)
- **CSS Classes**: kebab-case (`grid-container`, `row-hint`)

## Code Organization Principles

- **Separation of Concerns**: HTMLは構造、CSSは見た目、JSは動作と明確に分離。
- **Encapsulation**: ゲームのロジックを `CodeBreakerGame` クラス内に閉じ込め、グローバル変数を最小限に抑制。
- **DOM Interaction**: `data-row` や `data-col` 属性を活用してグリッドのセルとロジックを紐付け。

---
_Document patterns, not file trees. New files following patterns shouldn't require updates_
