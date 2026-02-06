# AGENTS.md

## 目的
このプロジェクトでは `C:\Users\渡慶次裕太\AGENTS.md` を共通基盤として適用し、
本ファイルにはプロジェクト固有の差分のみを記載する。

## 適用範囲
- `C:\Users\渡慶次裕太\dev\playwright-learning` 配下

## プロジェクト固有運用
- 返答は日本語で行う（ユーザーが別言語を明示した場合のみ切り替え）
- 変更前に影響範囲を短く共有する
- Playwrightシナリオ変更時は、対象シナリオ名と実行コマンドを報告に含める

## プロジェクトコマンド
- install: `npm install`
- build: `npm run build`
- start: `npm run start`
- scenario:google: `npm run scenario:google`
- scenario:login: `npm run scenario:login`
- scenario:wikipedia: `npm run scenario:wikipedia`
- test/lint/typecheck は未定義のため、必要な実行は事前に確認する

## Skill運用
- 専用Skillは未整備。再利用したい手順が固まったら `skills/<name>/SKILL.md` を追加する

## 更新
- Last updated: 2026-02-06
