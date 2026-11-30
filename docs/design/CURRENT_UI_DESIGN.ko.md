# 현재 UI 디자인 단일 기준 — v2026.11.30.1120.1

**상태: 기획 / Gemini 디자인 제작 중 / 시각 승인 보류.** [English](CURRENT_UI_DESIGN.md)

본 문서는 유일한 현행 작업 절차이며 완성 시안 갤러리가 아니다. 기존 G1/G2/v8/v10/v11 및 Claude·GPT 디자인 제작 배정과 충돌하는 지침을 대체한다. 기존 자산과 승인 이력은 보존하되 신규 구현 기준이나 대체 시안으로 사용하지 않는다.

- Gemini/Antigravity: 디자인 콘셉트, 편집 가능한 소스, 별도 일러스트, PC·모바일 렌더링 전담.
- GPT: 경로·기능·권한·언어·시각 품질·원본 일치성 독립 검증 전담. 대체 디자인 제작 금지.
- Claude: 검증된 Gemini 시안에 따른 Next.js/React/TypeScript/Tailwind 및 동일 출처 BFF/Spring 프론트엔드 구현 전담. 신규 시각 콘셉트 제작, 미검증 시안 구현, 동시 작성 금지.
- 최신 참조 후보는 [PR #3501](https://github.com/wtrdd1-hash/Woldeok-Moneyverse-Migration/pull/3501), head e9b752d83e5b72d43f23f2c971e56ebfc84066eb 및 원본 이미지 8개. 크기·경로·기능 매핑 및 승인 주장 독립 검증 필요. 미병합 PR은 최종 시안 승인이 아니다.
- 실제 180경로와 기존 92경로 계약은 구분하고 새 경로 발견 시 반영한다. 실제 파비콘, 채택 기능, 서버 권한, 금액 정밀도, 게임 시간, 광고 표기, 영어 기본·한국어 두 번째·일본어/중국어/베트남어, 접근성 및 반응형/오류/빈 화면/권한 상태 유지.
- 배치별 실제 편집 소스, PC·모바일 이미지, 일러스트 출처, 경로/권한/API/상태/언어 매핑, 해시, 독립 시각 검증 필수. 승인 배치만 Claude 구현으로 인계한다. 별도 Test 백엔드·브라우저·보안·DB·롤백 검증 후 별도 승인에 따른 무중단 운영 승격.

[현행 매니페스트](CURRENT_UI_DESIGN_MANIFEST.json)는 제작 대기 상태로 디자인·운영 완료 증거가 아니다. [과거 기준 기록](historical-v2026.11.24-authority/README.ko.md) 보존. 기존 v10 이미지 검증기는 현행 승인 도구가 아니며 현행 PASS로 해석 금지. [문서 기준](../DOCUMENT_AUTHORITY.ko.md), [통합 기획서](../planning/INTEGRATED_PLANNING_MASTER.ko.md), [역할 정정 PR #3503](https://github.com/wtrdd1-hash/Woldeok-Moneyverse-Migration/pull/3503).
