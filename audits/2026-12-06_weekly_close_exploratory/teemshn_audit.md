# C 독립 레드팀 — 2026년 12월 첫 거래주 장마감 탐색 감사 및 가설 등록 v0.1

- run_id: `C-20261206-WEEKLY-EXPLORATORY-01`; 감사자: `teemshn` (C); 작성: 2026-12-06 KST.
- 기준 main SHA: `b2c4698cde7c0ac4c053d04cc03e9a6498b9ee66`; [SYSTEM_DIRECTION v1.1](../../SYSTEM_DIRECTION.md), [AGENTS](../../AGENTS.md), [C 지침](../../review_prompts/review_teemshn_redteam.md), [W1](../../tests/pilot_v0.2/weekly_option_protocol.md), [P1](../../tests/pilot_v0.2/prospective_data_protocol.md).
- universe: `2026-12-04-mpop-v1`, 102개 사용자 제공 목록 + 연구전용 QUBT/ACHR 2개. 독립 7종목은 변경하지 않음. schema: `C-weekly-exploratory-report-0.1`; model/policy freeze: NOT_FOUND / NOT_EVALUABLE. 공식 점수·거래·배포 변경 없음.
- 해당 주 11/30~12/4 ET, 관측 분석 12/1~4 ET; 최종 현물 cutoff 12/4 16:00 ET = 21:00 UTC = 12/5 06:00 KST. 공개문헌은 cutoff 이후 게시분도 **사후 설명**에만 이용. 11/30은 C 잠금 평가 기간이므로 계산 제외. 공개 페이지가 이전 날짜 일부를 함께 표시한 우발적 노출 기록: RGTI 등의 이전 일자 및 옵션 흐름 과거 행; 이번 연구에서는 해당 행 미사용. 2024/2025/2026 Jan–Nov 기존 분할 변경·재튜닝 없음. A/B 독립 봉인 결과를 열람하지 않았고 공용 수동 queue와 기준서는 이미 열람했으므로 완전 블라인드가 아님.
- 12/1~3 탐색, 12/4도 사전 freeze 증거 미확보로 retrospective exploratory. 예측서가 발견되더라도 타임스탬프와 원본 입력을 대조하기 전에는 전향 적중으로 승격하지 않음.

## 1. 결론

**탐색 연구 계속 / 정식 감마 예측·거래 성과 HOLD.** 시장의 급변 종목을 우선 연구한다는 방향에는 유용성이 있으나 후보 목록이 만들어진 시점부터 실제 가격 변화를 선행 예측했다는 증거는 없다. 특히 양자주가 12/3 동반 급등한 뒤 12/4 동반 급락한 사례와 암호화폐주의 연속 약세는 같은 급등·거래량 신호만으로 상승 방향을 결정할 수 없음을 보여준다. 현물 점화, 감마 잠재력, 방향, 유지시간, 실행가능성·가격을 분리해야 한다. 상승 및 하락 시나리오를 각각 세우되 실제 딜러 헤지의 인과는 unknown이다.

이번 회차에는 104개 기초자산의 4세션 공개 일봉 열람 및 일관성 검사를 완료했다(416개 날짜×기초자산 관측). 계약별 체인 104개 완전 검증, 102개 정량 감마 스캔, 실제 호가 접근, A/B 점수 재산출은 완료하지 않았다. 현물 검증과 감마/실행 검증을 혼동하지 않는다.

공개 저장소 권리 제한: 이번 보고서는 C의 독립적 연구 해석, 반례, 출처 URL, 검사 범위와 가설의 정의/판정 절차만 보존한다. 제공처 원시 시세·체인, 종목별 수익률/랭킹 데이터셋, 미확인 공개 파생값/정량 집계·비공개 원본 해시를 게시하지 않는다. 원시/파생 데이터 재배포 및 제품 이용권은 pending; 공식 대시보드 입력으로 사용 금지. 정량 탐색값은 이번 개인 연구 응답과 분리되며 재사용/공유 권리 확인 후 적법한 별도 산출물로 추가할 수 있다. 공개 보고서의 정식 적중률·계약 손익·수익률은 null이지 0이 아니다.

## 2. 실제 시장 결과와 반례

### 2.1 시장 국면
12/4 미국 고용 통계 발표와 AI/기술주 위험 회피 국면이 겹쳤다. AP의 당일 종가 기사, BLS 공식 발표, StockTitan 당일 종가 업데이트로 광범위 기술주 약세와 상대적인 방어주 강세를 교차 확인했다. 12/4 장마감 시장의 VIX 상승은 사후 국면 정보다. 금요일 VIX 종가(현물보다 늦은 시각일 수 있음)나 장 마감 후 뉴스로 목요일 예측을 꾸며서는 안 된다. VIX9D/VIX3M과 동기화된 종목 IV·시점별 국면은 미확보. VIX 단독으로 방향을 확정하는 가설은 불충분하다.

### 2.2 종목군별 실제 관찰과 해석

| 사례 ID | 대상 / 관찰 | 경쟁 가설 및 반증 / 향후 필요한 증거 |
|---|---|---|
| C-W01 | RGTI, QBTS, IONQ: 12/3 양자테마 동반 급등, 12/4 동반 반전. QUBT도 유사하나 연구군. | NSA의 12/2 양자내성 암호 전환 권고와 테마 유입이 경쟁 설명. 강한 콜 수요/딜러 재헤지 가속은 가능하지만 12/3 급등 이전 실제 체인과 주문 방향이 없으므로 입증 불가. 다음날 추격·일괄 롱콜 접근의 반례. 만기/시장 동반 위험/이익실현/뉴스 선반영을 분리. |
| C-W02 | SNDK: 12/3 강세 뒤 금요일에도 상승을 유지하여 양자주의 반례가 됨. MU, AMD, DELL, IBM은 목요일 강세 후 반전. | 메모리 산업 재평가 및 개별 수급의 차이, 금요일 장중 고점과 종가 경로 분리. 강한 현물 모멘텀이 재료 지속성에 따라 다르게 작동한다는 후보. 업종 공통 요인 제거 및 계약별 IV 변화 필요. |
| C-W03 | PANW: 목요일 사이버보안 강세 뒤 금요일도 상승 유지. CSCO와 ANT도 강세 지속 사례. | 같은 뉴스·모멘텀이라도 양자주 반전과 다르게 동작. 신규 공시 여부/보안 수요의 지속/주식 유동성/시장 베타/콜·풋 만기 구조를 비교할 필요. |
| C-W04 | MSTR, COIN, MARA, BMNR, CRCL: 목요일 하락 후 금요일에도 약세. | BTC/ETH 등 기초 위험자산 연동과 레버리지 구조, 공포성 헤지, 하방 델타 재헤지 가설. 암호화폐 보유/거래소/채굴/스테이블코인 사업 차이 및 기초자산 시세를 별도 통제. 동일 테마가 함께 하락했으므로 독립적인 반복 적중이 아님. |
| C-W05 | AI: 12/2 장 이후 분기 실적 발표, 12/3 급락 이후 12/4 약세. | 기업 실적·가이던스 변화라는 강한 경쟁 원인. C3.ai 뉴스에서 연간 전망 철회 보도 확인; 공시 시각 이전 점화와 발표 이후 점화를 분리. 가격 하락만으로 풋 이익이나 감마 원인 확정 금지. |
| C-W06 | CRWV, IREN, COHR, ORCL, AVGO, MRVL, NVDA, LITE, CIEN: AI 인프라·네트워크·반도체 약세. CRWV/IREN은 수동 관심25 밖의 큰 하방 사례. | 테마 선호가 실제 노출 맵을 불완전하게 커버. 감마 신호 누락이라는 확정은 불가(사전 신호 없음). 기초자산 102개 전수의 저비용 기본 스캔 필요. AI 관련 계약/재무/전력 노출 및 섹터 요인을 분리. |
| C-W07 | OKLO, SMR, BE, GEV, VRT / ASTS, RKLB: 원전·전력·우주 동반 약세. | 주도주 선호가 강한 후보군에 집중될 때 동일 위험요인 중첩 발생. 현금 및 동시 노출 분리, 금리·성장주 베타·테마 상관을 경쟁요인으로 기록. |
| C-W08 | AMC, F, RBLX, GM 및 헬스케어/필수재 일부는 시장 약세 속 상대 강세. | 시장 공통 위험 회피에 대한 반례. 낮은 연구우선순위를 감마 가능성 0으로 해석하지 않는다. 개별 이벤트·현물 거래량·옵션 구조를 동등하게 검토하는 미탐 후보로 보존. |
| C-W09 | AAPL, BAC, KO 대조군의 금요일 변동은 양자·암호 그룹보다 상대적으로 제한적. | 대조군이 조용했다는 사실만으로 감마 특징의 인과 효과는 증명되지 않음. 규모/베타/평균 거래량/IV/만기보유를 매칭한 대조를 추가. |
| C-W10 | QUBT는 양자 사례와 방향이 유사하고 ACHR도 하락했으나 두 종목은 mPOP 목록 미확인 연구군. | 지원 추정이나 외부 거래소 상장만으로 거래 적격 판정 금지. brokerage contract_id별 신규진입·청산 확인 전 순성과와 운영 순위에서 제외. |

### 2.3 수동 연구 queue 25/10/3 진단
현재 수동 queue의 session_reference는 12/3이며 사전 예측 봉인과 정량 순위가 아니다. 목요일 급등 이후 선정된 항목을 목요일 적중으로 세지 않는다. 금요일에는 관심군이 비관심군보다 변동 큰 사례에 더 집중했지만 이는 방향 적중이 아니다. 관심군의 다수가 약세였으며 관심군 밖의 급격한 변동도 확인했다. 핵심 3(RGTI/SNDK/MSTR)은 같은 주에 상이한 경로를 보여 준 좋은 감사 사례이지만, 체결 가능한 수익성을 검증한 표본이 아니다. 대조군과 고정 7 파일럿은 별도 유지. 25/10/3은 수집 및 분석 작업 우선순위로 유지할 수 있으나 경보 정확도, 발생 확률, 거래 순위의 대용으로 사용할 수 없다.

### 2.4 핵심 옵션 증거 (가격/체인 원본 비게시)
- RGTI/QBTS: 12/3 OptionsBell unusual trade digest에 주간 콜과 풋이 모두 나타난다. 12/3 15:59 ET 표시 레코드는 연관 근거지만 공개·집계 이용시각, 체결 주도, 멀티레그 여부, 신규/청산, 합산 범위는 미확인. QBTS Tradytics의 날짜별 방향분류는 12/3 상승 쪽에서 12/4 하락 쪽으로 변화했으나 전체 콜 프리미엄과 net 분류는 서로 다른 값·개념. 콜 우위만으로 상승 감마를 선언하면 실패할 수 있다.
- IONQ: FirmTape의 12/3 날짜 URL에서 12/4 15:42 ET 현재 스냅샷도 노출. 두 추정 방식(OI book vs volume book)의 순감마 부호가 반대 예시를 보여 준다. 날짜 query URL만 신뢰하면 미래 정보가 들어간다. OI/volume-based 추정은 실제 딜러 포지션이 아니다. 감마 flip, call wall/put wall은 추정 정의·시점·만기 범위·부호가 일치할 때만 쓸 수 있다.
- SNDK: Tradytics는 목요일과 금요일 흐름 분류의 방향이 반전되었다고 표시하나 주식 종가 경로와 단순 비례하지 않았다. 다른 unusual activity 제공처는 다른 결과를 제공하며 표본 제한, 집계 종료시각, 전체 범위/비정상 표본, 만기 가중, net premium 정의가 다르다. 장 마감 이후 표본을 목요일 cutoff 입력으로 금지. 콜/풋 프리미엄 우위는 매수자 주도성/딜러 노출 증명이 아니다.
- MSTR: SignalEdge의 12/3 EOD 만기별 체인 표본은 전체 만기 아님. 임박 만기 max pain와 다음날 현물 경로가 일치하지 않은 사례이며 put/call volume과 차기 만기의 OI 비율도 다른 개념. OptionsDatabase 12/4 15:17 snapshot은 풋 쪽 프리미엄 부담을 시사하나 같은 cutoff 및 개시/청산 분류가 검증되지 않았다. 최대 고통 행사가가 목표가라는 해석은 기각 대상 가설로 분리.
- 위 공급원 열람은 부분적 연구. 약관·AI 처리·팀 공유·공개 파생값 생성 권리와 실제 entitlement를 확인하지 못함. raw_saved=false; 정식 GEX/P/I/H_time/T/R 및 계약 성과는 null. 호가 history 및 사이즈 없이 수익률을 뒤에서 계산하거나 당시 거래가능하다고 선언하지 않음.

## 3. 실측 방법·범위와 품질 검사

- 104개 기초자산마다 12/1·2·3·4 ET 정규장 OHLCV 공개 일봉 검색 결과를 대조했다. 102개와 연구군 2개 구분. 주간 이전 데이터와 이후 관측을 입력에 섞지 않음. source: StockAnalysis 종목별 history (출처 표 참조). 독립 두 번째 전체 시계열 미확보. 사후 조회 데이터는 최초 공표 당시의 vintage 보장 없음. 분할/배당 조정과 가격 수준은 별도 감사.
- 416 관측 날짜의 중복/완전성, OHLC 순서 및 양의 가격/유효 거래량 검사를 실시. 명백한 누락/범위 오류를 발견하지 않음. 제공처 표시 change와 raw close의 재계산 불일치 사례는 BAC, GM, GS, HD, MARA, NVDA, PEP, PYPL, QCOM. 이는 오류 확정이 아니라 배당/조정/정의 차이와 자료 충돌 후보. 해당 종목 제외 민감도 검사에서도 광범위 약세 및 급등 지속의 취약성은 유지. 원시 조정정보와 별도 원천 확인 필요.
- 진단 수식: 종가 방향 = C(t+1)/C(t)-1; gap = O(t+1)/C(t)-1; 장중 방향 = C(t+1)/O(t+1)-1. 12/1 종가→12/4 종가와 12/1 시가→12/4 종가는 서로 다르고 11/30 제외로 완전한 주간 수익률 아님.
- W1 가격 대리 라벨: 12/3 cutoff의 1세션 max high / 12/4 open -1 >= 10%; 12/1 cutoff의 3세션 max high(12/2~4)/12/2 open -1 >= 10%. 12/2 및 12/3 cutoff의 미완결 3세션 및 12/4 cutoff 이후는 censor. -10% 저가 경로는 대칭 연구 제안, 풋 공식 라벨 아님. 일봉 고가/저가 도달은 순서와 체결 가능성을 제공하지 않음.
- 사후 탐색 규칙: 12/3 +5% 또는 +10% 현물, 혹은 -5% 하락 후 12/4 종가 방향; 12/3 현물량 / 12/1~2 평균 >=1.5 보조층. 이것은 RVOL20이 아니며 정식 M1은 아님. 이틀 비교 기저율 및 비관심군 비교, 조정 의심 제외 민감도 분석 수행. 수치 공개권은 보류이나 해석은 아래 가설에 반영. 동일 세션 102종목은 102번 독립 실험이 아님.
- 정식 성과: TP/FP/FN/TN, precision/recall, PR-AUC, gamma ablation, calibration, 옵션 비용차감 ROI, 포트폴리오 손익은 not_measured. A/B freeze 및 계약 호가/비용/적격성/허용 모델 입력 부재 때문이다. 관찰 연구의 조건부 비율, 사용자에게 제공한 탐색 통계는 사전 적중률로 이관 금지.
- 1/3/5/7 calendar 경계 및 시간대 맞춤, timestamp/vintage, OCC OI와 volume의 별도 의미, FINRA SI 공개일, 차기 주간 DTE/휴장일/브로커 청산 시각의 검증 미완료. 원시 체인을 적법하게 저장하고 읽어온 사례 없음.
- 민감도: 상승 지속의 실패 사례는 표시 change 불일치 종목 제외 후에도 유지. 하락 지속 관찰군은 MARA 제외 후에도 남은 종목이 하락했으나 장중 -10% 저가 사건의 해당 사례가 제외되므로 임계 라벨에 데이터 품질이 영향을 미칠 수 있다.

## 4. 가설 등록부 — 초기 H01~H24, 이후 누적 관리 (v0.1)

**모든 가설을 보존한다.** '미검증'은 삭제/배제가 아니라 다음 관측에서 검증할 상태다. 아래 임계값은 retrospective 후보이며 정식 점수·컷오프 승인 아님. 이번 주 발견을 전향 적중으로 쓰지 않는다.

| ID | 가설 / 예상 메커니즘 | 이번 관찰과 반증 | 다음 검증: 입력·비교·실패 기준 | 상태 |
|---|---|---|---|---|
| H01 | P(잠재) 높은 종목에서 I(점화) 동반 시 향후 급등/하락 가속 빈도가 증가 | 양자·암호의 큰 경로는 잠재 사례이나 P/I 원본 불명 | cutoff 당시 전 체인 gross gamma/ADV와 점화 기록; M1과 동일 경보 예산, W1 라벨과 방향별 라벨; 개선 없으면 약화 | OPEN |
| H02 | near-ATM/단기 만기 감마 집중이 현물 변동을 증폭 | QBTS/RGTI 임박·차기 만기 거래 사례; 금요일 반전도 가능 | DTE 0/1–2/3–4/5–7/8–12/13–30 분리, moneyness band·OI·승수·현물 동시성, 동일 IV/유동성 대조; 추가효과 없음이 반증 | OPEN |
| H03 | volume/OI 이상치가 신규 포지션 구축을 선행 | unusual prints는 있지만 종료/롤·멀티레그 가능 | 다음 공개 OI 변화, 시각·trade classification, 거래량/OI 기준 정의; 오픈 비율/라벨 성능이 대조와 같으면 약화 | OPEN |
| H04 | short dealer gamma가 양/음 방향을 증폭, long gamma가 완충 | IONQ 상반된 추정 부호, 실제 dealer 미확인 | gross gamma=Σ(OI×multiplier×abs(gamma)×S²×0.01), 가정별 hedge shares, 양측/중립 민감도, 실제 dealer 증거 없으면 인과 unknown; 부호 변경 시 방향 취약 | OPEN |
| H05 | 현물 +5% 및 거래량 증가가 다음 세션의 상승 지속을 예고 | 양자 급등 후 반전 다수; SNDK/PANW 등 지속 반례. 단순 추격 규칙 취약 | t 종가 +5% / +10% 및 RVOL20 층; next close / next open->high 별도, 상방 베이스라인·시장/섹터 중립; 무감마 baseline 대비 검증 | CONTRARY_CASES |
| H06 | 현물 -5% 및 음의 재료/거래량이 다음 세션 하락을 지속 | 암호화폐와 AI 연속 약세, 공통 테마 의존 | t cutoff 확인된 하락과 RVOL20, 다음 종가 및 open->low; 단순 시장 하락 예측 및 섹터 베타 대조; 날짜/테마 블록, 풋 별도 등록 | SUPPORTIVE_EXPLORATORY |
| H07 | 강한 상승 신호는 공통 테마 위험 변화 시 반전한다 | 양자 동반 상승→반전, AI 인프라 매도 | t 시점 매크로/섹터 베타·변동성, 일정 사전 공표; 반전 조건과 비반전 조건 비교; 미래 VIX/뉴스 금지 | SUPPORTIVE_EXPLORATORY |
| H08 | VIX 상승은 방향이 아니라 변동·거래비용·위험 regime을 조절 | 금요일 시장 위험회피와 일부 방어 강세 병존 | VIX/VIX9D/VIX3M 시각·백분위·변화와 개별 IV interaction; M3/M6 ablation; 모든 종목 동일 가점 금지 | OPEN |
| H09 | 25 관심군은 큰 변동을 농축하지만 102 전수 스캔을 대체 못한다 | CRWV/IREN, AMC/F 등 관심 밖 변동, 현 수동 queue 사후 선정 | 사전 25/10/3+무작위/동일 유동성 대조, W1 이벤트 분모 전체; recall 및 alert budget당 정밀도 개선 없으면 우선순위 수정 | SUPPORTIVE_EXPLORATORY |
| H10 | 만기 임박 헤지 풀림/롤이 가속 뒤 반전을 만든다 | 금요일 양자 반전과 만기가 겹침; 일반 시장 위험도 경쟁설명 | 만기별 gamma/OI 변화, 롤 흐름, 통제된 비만기일·차주 만기 실험; 동일 반전 빈도면 약화, 0DTE 별도 | OPEN |
| H11 | IV·theta·spread를 고려하면 가격 적중과 옵션 이익은 불일치한다 | QBTS/RGTI/MSTR/SNDK 고변동 주간; 실제 옵션 순손익 미측정 | 동일 OCC id ask→bid/size·수수료·slippage, IV 및 theta 변화; 현물 라벨와 net ROI 교차표, no_trade/missing 분리 | OPEN |
| H12 | 공매도 잔고/float 및 DTC가 squeeze 잠재력을 높이며 점화와 상호작용 | 기업별 해당 cutoff SI/float/CTB 미검증, 가격 상승만으로 숏커버 불명 | FINRA/거래소 SI 공개일·결제일·float 동일 시점, DTC=SI/ADV20, 일일 short volume 별도; M2/M5 ablation | OPEN |
| H13 | max pain으로의 수렴이 만기 근처에 나타난다 | MSTR 임박 만기 추정치와 현물 경로 불일치 사례 | cutoff 당시 실제 만기 OI 및 추정식, 거리와 방향 비교; 무변화/ATM/기초 베타 baseline, 회사 이벤트 층; 목표가/필연으로 사용 금지 | CONTRARY_CASE |
| H14 | signed flow가 raw call/put ratio보다 방향을 더 잘 판별한다 | QBTS/IONQ/SNDK/MSTR에서 ratio·순프리미엄·서로 다른 book/범위 불일치 | buy/sell initiation, multileg grouping, timestamp, OI update와 전문 정의 검증; 단순 방향과 out-of-sample 비교 | OPEN |
| H15 | 동일 테마 경보 집중은 표면 적중률을 과대평가하고 동시 위험을 키운다 | 양자, 암호, AI, 원전/우주 동반 변동 | 테마/이벤트/날짜를 클러스터, block bootstrap; effective n 및 포지션 상관, 중복 경보 제거 후 비교 | SUPPORTIVE_EXPLORATORY |
| H16 | gross gamma의 절대 크기보다 ADV/유동성 대비 압력과 실행비용이 유용 | 소형·대형 혼재 및 심한 변동; 소형선호 자체로 유리함 불명 | gross gamma/USD ADV, spread/ask, size, 표준 승수, float; 규모/유동성 층에서 M4 vs M1 및 net 성과 비교 | OPEN |
| H17 | 갭 후 추격은 전일 종가 기준 적중에 비해 실행 가능성이 낮다 | 금요일 여러 종목의 장중 반전; 장중 고가 도달은 실제 수익 아님 | gap, 진입가능 ask 시간, 다음 bid와 지연, no_trade 조건, 갭 제외 W1 라벨; 동일 정책 baseline | OPEN |
| H18 | 동시간 매칭 대조군과 시장/섹터 중립 수익이 진짜 추가 설명력을 드러낸다 | 대조 3은 비교적 조용, 전수 시장 약세; 선택 편향 | 베타/규모/IV/유동성 matched controls, M0/M1, 중립 수익, 동일 cutoff/경보 예산/유효 표본 | OPEN |
| H19 | 단일 점수보다 P/I/H_time/T/R 분리 산출이 가격 방향·거래품질 구별에 유리 | SNDK vs RGTI vs MSTR 경로 차이, 옵션 부분 데이터만 | 각 축 사전 고정, ablation 및 고정 정책 비교; coverage와 손실 위험 함께, 단순 합계/임의 확률 금지 | OPEN |
| H20 | 뉴스 최초 공개시점과 재료 유형이 가격 점화 지속성을 조절 | NSA 권고 후 테마 급등/반전, C3.ai 실적 후 급락, 메모리/사이버 강세 지속 사례 | 최초 공식 공시 timestamp, 중복·정정 및 희석/실적/매크로/공급계약 플래그, 뉴스 없는 군 유지; t 당시 알려진 사실만 | SUPPORTIVE_EXPLORATORY |
| H21 | 옵션 감마 모듈의 설명력이 현물 모멘텀보다 독립적이어야 최종 채택 가치가 있다 | 이번 주 가격/뉴스 해석만으로도 많은 움직임 설명 가능; 감마 입증 못함 | 동일 계약·정책·비용·예산·유효 표본으로 M0/M1/M4~7 및 no-gamma baseline, PR-AUC/선행/순성과·낙폭 비교 | OPEN |
| H22 | 하방 가속과 상방 squeeze는 대칭이 아닐 수 있다 | 양자 상승 뒤 반전, 암호·AI 하락 지속. 상승/하락 임계 빈도 비교 시 시장 방향 편향 | 각각 사전등록된 방향 라벨과 풋/콜 선택, 동일 horizon과 비용/위험, 국면·테마 층; 차이가 반복하지 않으면 약화 | SUPPORTIVE_EXPLORATORY |
| H23 | 수급 흐름의 변곡/약화가 최적 청산 후보 정보를 추가한다 | 양자·SNDK 흐름 방향 전환과 현물 경로 상이. 시각 불일치 | 동기화된 I 변화 및 조건부 gamma, 트리거 이후 next valid bid; 고정 1/2/3세션 청산 대조, 양/음 겹침 순서 불명 처리 | OPEN |
| H24 | 권리·시점·기업행동·거래 적격성 누락이 성과를 체계적으로 과대추정한다 | change 정의 충돌, FirmTape 날짜 불일치, 과거 지원/계약/공개권 불명 | 원본 vintage 및 조정 event 확인, 2차 출처 대조, eligible contract/fees/rights, 포함·제외 민감도와 coverage; 누락을 0으로 처리 금지 | SUPPORTIVE_EXPLORATORY |

## 5. 향후 회차 동일 가설 검증 규격 제안 (A/C 검토용, 아직 미동결)

가설의 명칭/ID는 지속 보존하고 revision으로 변경. 원본을 덮어쓰지 않는다. 가설당 `hypothesis_id, revision, pre_registered_at, frozen_at, rules_commit, universe_version, model_id, source_rights, cutoff_utc, horizon, direction, feature_definition, trigger, event_id, eligible_n, observed_n, triggered_n, TP, FP, FN, TN, missing_n, blocked_n, censored_n, no_trade_n, baseline_id, precision, recall, PR_AUC, uncertainty, lead_time, net_return, risk, status, failure_ids`를 기록하며 비교 가능성이 없는 결과는 null로 둔다. 원인 설명 가설과 이진 예측 가설, 데이터 검증 가설은 서로 다른 검정으로 관리.

1. 다음 사전 관측부터 후보 전수 및 비선정군을 동일 cutoff로 고정하고 `available_at<=cutoff` 필수. 사전 동결 영수증과 immutable commit 참조. 신호의 발생일/표본·정확한 정의, 예상 방향/시간창, 실패 조건, 계약 선택·위험 기준과 미확인 값을 저장. 적법한 저장·공유 권한이 전제다.
2. 1/3세션 +10% W1 상방 대리 라벨 유지. 신규 하방 및 5세션/7일 horizon은 별도 사전등록. 20일 RVOL·실현 변동, VIX 국면 및 동일 시각 옵션 입력을 확보 후 비교. 향후 1/3세션 종료 때 원래 예측을 수정하지 않고 outcome append. 12/4 이후 결과도 실제 freeze 이후만 전향 평가.
3. 매주 가설별 이진 사건 정밀도와 재현율을 분모 포함 누적. 상승/하락 별도 및 102/연구군/고정7/관심25 각각 분리. 중첩 horizon·같은 날짜·테마 이벤트 클러스터를 별도로 집계. baseline: M0 기저율, M1 현물 모멘텀, 시장/섹터 항상 동일 방향, 현금 대기. 공동 예측분모에 대한 무감마 대조 필수.
4. 사전등록 검정 후보는 충분한 서로 다른 시장 국면과 날짜가 축적되기 전 변경 확정 금지. 표본 부족 시 불확실성 유지. 검증 실패도 영구 기록; 새 버전은 미사용 기간에서 검증. 실측 통계 공개권 확인 후에만 별도 수치 데이터 공개.
5. 동일 계약의 실제 유효 ask로 진입, 이후 유효 bid로 청산하는 승인된 모의 정책을 전제로 비용 차감 순손익/낙폭/프리미엄 전액 손실/꼬리 위험/미측정을 기록. 손익 좋은 계약 사후 선택 금지. 정책/위험/비용·브로커 적격·이용권이 충족되지 않으면 순성과 HOLD.
6. 최초 1개월 전향 모의 연구 이후 데이터 충족도 및 정밀도와 순성과 차원을 함께 검토. 고승률 자체를 최종 목표로 바꾸지 않고 동일 시작자본·동일 배정·동일 비용·현금·위험 제약에서 비교. 공식 모델/가중치/정책 변경은 사용자 승인 대상이다.

## 6. 실패 원인 / 우선순위 및 회귀시험

| ID | 심각도 / 실제 상태 | 방지 및 재검증 |
|---|---|---|
| C-WF01 | critical: 현재 사전 freeze 증거 없음; RETROSPECTIVE | 미래관측 전 ledger·receipt 자동 확인, absent이면 exploratory; 동결 이후에만 미래 outcome 연결. |
| C-WF02 | major: 데이터 시간 충돌(IONQ date URL vs 표시 snapshot) | URL date, as_of, available_at를 독립 파싱; cutoff 후 필드 HOLD, 잘못된 만기 합산 regression. |
| C-WF03 | major: OHLC provider change 정의/조정 충돌 | 2원천/기업행동 대조, 조정·비조정 기준 분리 및 민감도 결과 보존. |
| C-WF04 | major: 수동 25/10/3을 점수·순위·성공 예측으로 오독 | queue timestamp·분모 및 후보 밖 이벤트 검사, 수동 queue와 frozen alert를 격리. |
| C-WF05 | major: OI/volume/put-call/estimated GEX를 실제 딜러 포지션으로 혼동 | 필드 단위와 동일 시점, 신규 OI, 멀티레그·부호 가정 검증; unknown 유지. |
| C-WF06 | major: 옵션 손익과 현물 수익을 혼동 | quote path/size/multiplier/fee/broker gates, id·DTE·청산시각 통과 여부 검사; 결측 null. |
| C-WF07 | major: 공표·사용권/배포권/브로커 개별 계약 미확인 | data_rights/eligible 상태 default HOLD; 권리 확인된 별도 자료와 공개 감사문서만 공유. |
| C-WF08 | major: 시장 하락 기저율 및 테마별 상관 미조정 | 날짜 및 이벤트 클러스터 비교, 무조건 하락/상승 baseline 및 공통 유효표본, repeated event dedup. |
| C-WF09 | major: locked 기간 우발 노출 및 현재 구성종목 생존편향 | 과거 행 계산 제외, 접촉 기록, 해당 영향 케이스 미래 재평가; 과거 지원 목록과 delisting 확인 전 역사 성과 확정 금지. |
| C-WF10 | improvement: 가설/실패 ID 누적되지 않으면 초기 착안 유실 | H01~24 및 신규 가설 모두 보존, 정의·예상 경로·반례·실패 기준·날짜·버전·공개권 상태 연결. |

우선순위: P0 사전동결·권리·비용/적격성 및 동기화; P1 102 기본 현물/소규모 옵션 연구 큐와 전수 누락 검사, 최초 3+대조군 호가 관측; P2 전향 가설 누적 및 동일 정책 M0~M7 비교. 이번 감사가 LIVE_DISABLED 해제나 배포·실거래 승인을 의미하지 않는다. A에 통합 검토 제안, B에 독립 체인·원천 확인 요청 사항으로 본 보고서를 남긴다(별도 전송/자동 실행 없음).

## 7. 연구 모집단 전체 (104개 식별자)

기존 universe.csv의 분류를 그대로 이용한 감사 범위 메타데이터이며 실시간 broker eligibility 및 순위 아님. 102개 전수 및 연구 전용 2개 모두 4세션 가격 접근 검사. 세부 체인 분석은 2.4의 부분 사례만.

- Industrials (12): AAL, BA, BE, GEV, GRAB, LMT, RKLB, SMR, SPCX, UBER, UPS, VRT
- Technology (35): AAPL, ADBE, AI, AMD, AVGO, CIEN, COHR, CRM, CRWV, CSCO, DELL, FIG, FSLR, IBM, INTC, IONQ, IREN, LITE, MARA, MRVL, MSFT, MSTR, MU, NVDA, ORCL, PANW, PLTR, QBTS, QCOM, RGTI, SHOP, SMCI, SNDK, TSM, U
- Consumer discretionary (15): ABNB, AMZN, BABA, CPNG, F, GM, GME, HD, LCID, LULU, MCD, NKE, RIVN, SBUX, TSLA
- Communication services (9): AMC, ASTS, DIS, GOOGL, META, NFLX, RBLX, RDDT, VZ
- unknown (1): ANT
- Financials (13): BAC, BMNR, C, COIN, CRCL, GS, HOOD, JPM, MA, PYPL, SOFI, V, WFC
- Consumer staples (5): COST, KO, PEP, PG, WMT
- Energy (4): CVX, OKLO, OXY, XOM
- Health care (8): JNJ, LLY, MRK, MRNA, NVO, PFE, TEM, UNH
- 연구 전용(2): QUBT, ACHR
- 고정7: AAPL TSLA BAC RGTI SMR / QUBT ACHR.
- 수동 관심25: RGTI QBTS IONQ AI PLTR TEM U SNDK MU AMD INTC NVDA SMCI PANW NFLX MSTR MARA BMNR COIN SMR OKLO BE RKLB ASTS TSLA.
- 심층10: RGTI QBTS IONQ SNDK MSTR PANW NFLX COIN MU TSLA; 집중3: RGTI SNDK MSTR; 대조3: AAPL BAC KO.

## 8. 증거 URL / 접근 상태 (2026-12-06 KST 조회)

| 출처 | 관측 범위 / 제한 |
|---|---|
| [AP 12/4 마감](https://apnews.com/article/3bc4ddd96bd53fd0f3b81dafae86ad06) | 주간·금요일 지수 종가 맥락. 사후 기사. |
| [BLS 고용](https://www.bls.gov/news.release/empsit.nr0.htm), [공표 일정](https://www.bls.gov/schedule/2026/) | 12/4 08:30 ET 발표, 수정 가능; 이후 뉴스와 구분. |
| [NSA 12/2 PQC](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) | 공개 권고. 실제 양자 암호 해독 또는 딜러 흐름을 입증하지 않음. |
| [12/3 시장기사](https://www.stocktitan.net/articles/stock-market-today-live-december-3-2026) / [12/4 시장기사](https://www.stocktitan.net/articles/stock-market-today-live-december-4-2026) | 장중/장후 업데이트 혼재, 공개 시각과 종가 구별. |
| [The Block 12/3 BTC/MSTR/COIN](https://www.theblock.co/news/markets/2026-12-03-strategy-coinbase-shares-plunge-bitcoin-hits-realized-price-first-time-since-2023-449656) / [12/4 MSTR](https://www.theblock.co/news/markets/2026-12-04-strategy-mstr-stock-lowest-since-2024-bitcoin-unrealized-losses-450739) | 장중 기사 및 사후 기사. BTC 연동 설명. |
| [SNDK 메모리 기사](https://www.trefis.com/stock/sndk/articles2/631462/why-is-sandisk-stock-going-up/2026-12-04) | 업종 촉매 경쟁 설명, 기업 발표 자체로 오인 금지. |
| [C3.ai IR 발표목록](https://ir.c3.ai/news), [12/2 실적콜](https://ir.c3.ai/events/event-details/c3-ai-second-quarter-2027-earnings-call), [12/3 보도](https://www.fool.com/investing/2026/12/03/why-c3-ai-stock-is-down-today/) | 공식 일자/시간 및 설명 보도 구분. |
| [Cboe VIX](https://www.cboe.com/tradable-products/vix/), [metrics](https://www.cboe.com/data/quotes/vix/metrics) | 표시값/전일 대비 정의 차이 확인; 주식과 동시 cutoff 검증 필요. |
| [FINRA SI와 short volume의 차이](https://syndication.finra.org/content/short-interest-what-it-what-it-not), [OCC volume](https://www.theocc.com/market-data/market-data-reports/volume-and-open-interest/volume-query), [OCC OI](https://www.theocc.com/market-data/market-data-reports/volume-and-open-interest/open-interest) | 공식 개념 및 조회 경로 확인, 당일 전체 104 계약 데이터 확보/공표시각 검증 아님. |
| [QBTS 흐름](https://tradytics.com/research/QBTS/options), [12/3 unusual](https://optionsbell.com/unusual-options-activity/2026-12-03), [IONQ 날짜별 추정](https://firmtape.com/gex/ionq?day=2026-12-03) | 부분 표본/시간 혼재/공개권 미확인. |
| [SNDK Tradytics](https://tradytics.com/research/SNDK/options), [OptionsSentimentScreener](https://optionssentimentscreener.com/stocks/SNDK), [Optionomics](https://optionomics.ai/unusual-options-activity/SNDK) | 집계 대상·시점·방법 불일치. 위험 가설만 보존. |
| [MSTR SignalEdge](https://signaledge.tech/stocks/mstr/options), [OptionsDatabase 12/4 15:17](https://optionsdatabase.com/tickers/MSTR/DAILY/202612/MSTR_20261204_1517.html) | 제한된 만기/시각, 사전 입력/실제 유효 호가 아님. |
| [StockAnalysis 이용약관](https://stockanalysis.com/terms-of-use/) | 공개 검색 열람. 대량 재게시 및 경쟁 DB/제품·ML 훈련 제약. 공급자 권리 미확인. 원자료·파생 데이터 피드 저장/재게시 없음. |
| [RGTI history](https://stockanalysis.com/stocks/rgti/history/), [QBTS](https://stockanalysis.com/stocks/qbts/history/), [IONQ](https://stockanalysis.com/stocks/ionq/history/), [SNDK](https://stockanalysis.com/stocks/sndk/history/), [MSTR](https://stockanalysis.com/stocks/mstr/history/), [COIN](https://stockanalysis.com/stocks/coin/history/) | 12/1~4 공개 정규장 일봉의 대표 진입점. 전체 범위 §7의 동일 ticker history 검색; 원본 표 재배포 없음. 과거 행 우발 노출은 §0/metadata 기재. |

**마무리:** 이번 주에는 현물 수급·테마·방향·지속성의 가설을 실제 사례와 반례로 구체화하는 데 성공했다. 하지만 모델의 선행성 및 옵션 순수익이라는 최종 목적 검증은 완료되지 않았다. 가설별 기록을 다음 전향 회차부터 누적하고 반증도 보존한다. 모든 값에 대한 재현·권리 확인과 A/B 독립 동결 후 평가가 우선이다.
