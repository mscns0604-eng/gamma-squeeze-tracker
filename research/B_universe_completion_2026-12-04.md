# B 첫 작업 — 삼성증권 전체 감시 우주 확보 및 변동성 준비
- 2026-12-04 KST / GPT B / 연구 단계. 실전 거래 적격 점수 미산출.
- 조회 시작 HEAD 6575a93299894fbb2b880add7e7451805dd3d4d7. C의 universe.csv, metadata 및 감사보고서 보존.

## 1. 확인 결과
- 공식 안내는 약 100개 주식 기초자산 및 연장거래 예시 22개. 2024-04-15 출시 공지에는 당시 56개 및 순차 확대, 전체 조회 경로 #6371 및 mPOP 명시. 출시시점 목록을 현재 목록으로 대체할 수 없다.
- 현재 C 목록은 23행(22개 예시+1개 공지), metadata상 PARTIAL_NOT_FINAL. 공개 검색에서 전체 현재 목록 미확보. 공식 가이드 검색 색인은 확인했으나 본문 직접 열기 실패. C의 실측상 연결 Windows HTS 미확인; 이번 B가 별도로 설치/로그인/주문한 적 없음.
- RGTI는 사용자가 지목한 누락 종목으로 최우선 확인 대상이다. 미국 거래소 옵션 존재와 삼성증권 제공 여부는 별개. FSLR은 과거 수동 확인 지원, MU도 과거 수동 지원 및 공식 예시 포함, PLUG·ENPH는 과거 수동 미지원(2026-11-23); 현재 지원 여부 재확인 필요. 별도 universe_verification_queue.csv에 표시. 개인 계좌 정보는 저장하지 않음. C의 기존 공식 universe는 덮어쓰지 않고 사용자 과거 확인을 공식 최신 목록으로 승격하지 않는다.
- 타사 목록/미국 거래소 상장 옵션을 임의 추가하지 않는다. RGTI 및 FSLR 등 소형·고변동 종목의 누락이 분석 편향을 유발할 수 있으므로 기존 부분목록에서 산출한 전체 순위/미탐률 금지.

## 2. 전체 목록 확정 절차
1. 삼성증권 POP HTS 화면번호 #6371 또는 mPOP 전체메뉴 > 주식/투자정보 > 해외선물옵션 > 해외옵션가능종목. 미국주식옵션 필터 선택(지수/선물 제외, ETF 별도 분류). 현재 날짜·필터·총건수/화면 끝 여부를 확인. 가능한 경우 CSV/엑셀 내보내기 또는 전체 행 복사, 없으면 목록 전체 연속 캡처. 계좌·잔액·주문정보 제외. 내보내기 지원 여부 미확인.
2. 대안: 삼성증권 일반 상담 1588-2323에 미국 개별주식옵션 거래 가능 기초자산 전체 티커와 적용일, 계약/만기별 제한 및 갱신 공지 경로를 요청. 주문전담 데스크 1599-7488과 구분. 상담/자료 요청은 사용자가 직접 하거나 별도 허용된 경로 사용.
3. 전체 원본 수집 후 행 수, 스크롤 누락/중복, 상품유형, 종목코드 정규화, 동일 기초자산의 월간/주간 중복 제거, 조정계약 및 상장폐지, 공지 변경, 현재 신규진입·청산 제한 검증. 원본 총건수와 정규화 전후 차이 설명. 약 100개는 검산 참고값일 뿐 정답 강제 금지. 서로 다른 상품유형 포함 여부 명시. 확인 불가행은 unknown.
4. 완전성 검증 후 새 universe_version/metadata, 출처·시각·전체 추출 여부 및 원본 해시(허용 시) 저장. C 감사 및 A 통합 확인 후 전수 분석 배정. 주간/공지시 재확인, 변경 종목 추가·삭제 이력 보존. A/B 공통 cutoff, 종목 중복 없이 배정. B는 확인된 일부만 연구용 파일럿 가능하나 적격 확정 또는 전수 완료 주장 금지.
5. 매수/청산 가능 여부를 종목 목록과 별도로 확인. 실제 주문·로그인 정보 요청 없음.

## 3. 종목 목록 대기 중 병행 준비
Cboe 공식 VIX historical data 페이지에서 일별 VIX 및 VIX9D 등 다운로드 제공을 확인. 실제 파일 다운로드·시계열 검산은 미실시. 해당 출처의 재사용 조건과 공표시각 확인 후 cutoff 기준 VIX, VIX9D, VIX3M을 결합. 현재 VIX를 과거에 소급 적용하지 않음. C 요구자료 문서 research/B_C_historical_data_contract.md 참조. P/I/T 정량 분석은 현재 목록 확정 및 데이터 충족 후 수행; 감마/옵션 점수 산출이나 우월성 검증을 이번에 수행했다고 주장하지 않음.

## 출처
- 삼성증권 가이드 https://www.samsungpop.com/ux/kor/trading/foreignOption/guide/usaOptionInfo.do
- 서비스 출시 https://english.samsungpop.com/ux/kor/customer/notice/notice/noticeViewContent.do?MenuSeqNo=20804
- 삼성증권 상담 https://www.samsungpop.com/ux/kor/trading/foreignFutures/information/foreignFuturesFlow.do
- Cboe 변동성 이력 https://www.cboe.com/tradable_products/vix/vix_historical_data
- C 감사보고서 audits/universe_audit_2026-12-04.md 및 universe_metadata.json
