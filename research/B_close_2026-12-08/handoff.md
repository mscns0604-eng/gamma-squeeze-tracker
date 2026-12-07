# B — 12/7 ET 마감 연구 및 사용자 예산 방향 변경 (12/8 KST)
task B-CLOSE-2026-12-08-R1 / B / REVIEW → C audit, A integration. 기준 main f73389d776356f27957f8d78442e002f9fd8e461; 기존 PR #2의 5 상방 연구 후보 보존, 102 모집단 소속 검사. 사용자 신규 요청: 가상 거래별 총진입비용 상한 600,000 KRW, 주력 60,000–400,000 KRW, 400,000 초과–600,000 예외 비교, 60,000 미만 강제 제외 아님. 기존 5M 가상 시작자본 유지; 이전 300/400/500k fixture 보존; 위험/노출/청산·비용정책 미동결. 공식 SYSTEM_DIRECTION 통합은 A, 독립 고정7 및 C holdout 변경 없음. 추가 비용/실거래/자동 주문/자동분석/라이브 API 없음.

## 연구 목적
현물보다 옵션이 유리한 단기 변동성 국면을 찾는다. 고IV 또는 높은 옵션 거래량 자체로 유리하다고 간주하지 않는다. 방향/발생시점/실제 유효 호가와 비용/동일 지출 현물의 순수익을 분리. 상방: 동일 시각 같은 총지출 한도 내 정수주식 long stock과 롱콜, 잔여 현금 포함, 비용/FX 동일 기준; 하방: 롱풋 vs 현금, 현물 보유 시 회피손실 별도; 공매도 가상 비교를 실행 승인으로 오인 금지. 주식 단순 수익률과 프리미엄 수익률을 곱해서 기대수익으로 주장하지 않음. 1/3/5 세션 및 만기전 유효 bid, IV -10/-20pp 및 flat/reversal stress; full repricing 아직 미구현. 만기 손익 예시 intrinsic=max(±(S-K),0), 비용차감; 만기까지 보유/행사 권장 아님. 주력 구간 내 6–10/10–25/25–40만원 층, 40–60 예외 및 6미만 비교, 각 strata net PnL, EV, capital at risk, spread/fee drag, full loss, drawdown, no_trade/missing/blocked 별도. 60만원은 가상계좌 12%; 위험한도 더 엄격한 경우 0계약. 1계약 시험 fee 7.5USD each way, FX1500, M100 (not actual entitlement). max ask=(budget/FX-feeEntry)/M; breakeven exit bid=entry ask+(feeEntry+feeExit)/M if same FX and no extra costs. 6만원일 때 왕복 비용/진입비용 37.5%, premium 대비 46.15%; 40만원일 때 5.625%, 5.79%. 저가라고 좋은 게 아님. 실제 승수, fee, 환율 확인 필수.

## 12/7 ET 연구
시장: AP 당일 마감 기사 https://apnews.com/article/d6b55f296c12d0c2611bacf28426635b ; 반도체/TSLA 충격, 나스닥 약세, 일부 개별주 상대강도. 공개 스크리너/종가 자료 일부만 검토; 102 동일 기준 종가+체인 전수 재계산 아님. 종가 공급처 간 AMC/COIN 등 값 충돌, 장중 스냅샷이 일봉 close처럼 표시되는 경우 있음. 예시 체인은 12/7 공급자별 비동기 시점; 종가·실제 진입호가로 간주 금지. 공개 스크리너 페이지 접근 제한; 우회 금지. OptionsBell 12/7 URL에 12/4 print 표시되어 당일 거래로 사용하지 않음. 정식 PIT 및 OI 공개시각/승수/조정/호가사이즈/브로커 적격/rights 미확인. 실제 가격/옵션 값과 시장 파생수치 GitHub에 저장하지 않음. 독립 재현은 C가 허용된 출처에서 직접 검증. 
### SNDK (existing) — REASSESS_DOWN_OR_REBOUND
- 상방 지속 가설 약화; 반도체 급락과 주식분할/조정 계약을 분리. 근현가 콜/풋 샘플은 신규 상한 초과.
- 확인/반증: 전일 고가 회복·섹터 상대강도·새 콜 OI 증가 또는 저점 이탈·풋 OI 증가. 과도한 외가격 우회 금지.
- 자료: [source](https://stockscan.io/stocks/SNDK/price-history) · [source](https://www.investing.com/equities/sandisk-corp-options)
- formal P/I/G/T and observed net null; WATCH/HOLD only.

### PANW (existing) — REASSESS_BULLISH
- 상승분 일부 반납. 고가 현물과 계약비용 부담; 근현가 호가 미확인.
- 확인/반증: 금요일 종가 회복과 신규 OI 동시 확인; 근현가 비용 초과 시 대기.
- 자료: [source](https://stockscan.io/stocks/PANW/price-history) · [source](https://marketchameleon.com/Reports/UnusualOptionVolumeReport)
- formal P/I/G/T and observed net null; WATCH/HOLD only.

### ANT (existing) — REASSESS_BULLISH
- 신규 상장 상승 지속 가설 약화; 정규화 이력 부족, 급락 후 반전과 하락 가속 구분. 낮은 가격의 먼 외가격으로 예산 우회 금지.
- 확인/반증: 금요일 종가 회복과 근월 OI 증가 또는 저점 이탈 시 풋 별도; 근현가 호가 확인.
- 자료: [source](https://stockscan.io/stocks/ANT/price-history) · [source](https://timsstocklists.com/Options/OptionsChain?expirationDate=12%2F11%2F2026&ticker=ANT)
- formal P/I/G/T and observed net null; WATCH/HOLD only.

### AMC (existing) — WATCH_REACCUMULATION
- 종가 출처 충돌이나 모두 약세. 3.5콜 표본은 저가·넓은 스프레드·비용 부담으로 제외 가설. 실제 SI 공표시점 미확인.
- 확인/반증: 근현가 3/3.5 또는 차주 만기 실제 호가, 신규 OI 및 가격 상단 회복; 비용 때문에 수량을 늘리지 않음.
- 자료: [source](https://marketchameleon.com/Overview/AMC/) · [source](https://ca.investing.com/equities/amc-entertat-hld-options)
- formal P/I/G/T and observed net null; WATCH/HOLD only.

### RBLX (existing) — WATCH_BULLISH
- 기존 상방 가설 상대적으로 부합, BofA 업그레이드가 경쟁 설명. 주간 콜 샘플은 예산 내지만 spread 후보 기준 초과.
- 확인/반증: 월요일 고가 재돌파 및 갭 유지, 신규 OI/가격 동시 확인; spread 완화 및 호가 동기화.
- 자료: [source](https://stockscan.io/stocks/RBLX/price-history) · [source](https://www.investing.com/equities/roblox-corp-options) · [source](https://www.benzinga.com/analyst-stock-ratings/upgrades/26/12/63907849/this-roblox-analyst-turns-bullish-here-are-top-5-upgrades-for-monday-2)
- formal P/I/G/T and observed net null; WATCH/HOLD only.

### QBTS (new) — WATCH_BULLISH_CONDITIONAL
- 양자주 회복, 옵션 이상활성 및 근현가 콜 샘플 비용 적합; 고IV와 신규 OI 불명.
- 확인/반증: 월요일 범위 상단 돌파·근현가 OI 순증, 반증은 저점 이탈·동종업계 약세. 12/11 및 12/18 별도.
- 자료: [source](https://stockscan.io/stocks/QBTS/price-history) · [source](https://www.investing.com/equities/dpcm-capital-options) · [source](https://marketchameleon.com/Reports/UnusualOptionVolumeReport)
- formal P/I/G/T and observed net null; WATCH/HOLD only.

### RGTI (new) — WATCH_BULLISH_CONDITIONAL
- UK ProQure 계약 발표와 월요일 소폭 회복; 기존 지정 종목, 양자 공통 위험. 예시 11.5콜이 첫 OTM인지 미확인.
- 확인/반증: 월요일 고점 회복 및 11달러 인근 실제 ATM/첫 OTM, 차주 만기 OI 비교; 시장 대비 강도 약화 시 보류.
- 자료: [source](https://stockscan.io/stocks/RGTI/price-history) · [source](https://www.investing.com/equities/rigetti-computing-inc-options) · [source](https://investors.rigetti.com/news-releases/news-release-details/rigetti-wins-uk-government-contract-deliver-full-stack-quantum)
- formal P/I/G/T and observed net null; WATCH/HOLD only.

### COIN (new) — WATCH_BULLISH_CONDITIONAL
- 시장 역행 반등; BTC 반등과 옵션 가속 구분. 근현가 일부 콜은 예산 초과, 공급자 시점 차이.
- 확인/반증: BTC 동시 관측, 월요일 고점 회복, OI 순증과 실제 비용 확인; BTC 반전이나 고가 계약이면 대기.
- 자료: [source](https://stockscan.io/stocks/COIN/price-history) · [source](https://edison-dividends.com/articles/market-insights/sp500-market-close-2026-12-07/) · [source](https://public.com/stocks/coin/options-chain?expiration=2026-12-11)
- formal P/I/G/T and observed net null; WATCH/HOLD only.

### GME (new) — WATCH_EVENT_TWO_SIDED
- 12/8 공식 실적 예정; 근월 콜/풋 모두 활성. 이벤트 전후 IV crush 및 갭 위험.
- 확인/반증: 실적 이전/이후 별도, 방향 확인 후 신규 OI·호가·IV 재확인. 이벤트 발표 전 방향 단정 금지.
- 자료: [source](https://stockscan.io/stocks/GME/price-history) · [source](https://www.investing.com/equities/gamestop-corp-options) · [source](https://investor.gamestop.com/news-releases/news-details/2026/GameStop-Announces-Release-Date-for-Third-Quarter-Fiscal-2026-Results/default.aspx)
- formal P/I/G/T and observed net null; WATCH/HOLD only.

### TSLA (new) — WATCH_DOWN_OR_REVERSAL
- SpaceX 합병 논의 종료로 급락, 옵션 활동 높으나 0DTE 거래를 차주 수급으로 간주하지 않음. 주가 고가/근현가 비용 불명.
- 확인/반증: 월요일 저점 이탈·신규 풋 OI 또는 반등 상단 회복·콜 OI; 먼 OTM/0DTE 우회 금지.
- 자료: [source](https://stockscan.io/stocks/TSLA/price-history) · [source](https://stocknear.com/stocks/TSLA/options/contract-lookup?expiry=2026-12-11) · [source](https://apnews.com/article/d6b55f296c12d0c2611bacf28426635b)
- formal P/I/G/T and observed net null; WATCH/HOLD only.

## C/A 인계
C: 기존 5의 상승 가설이 사후 성과로 승격되지 않는지 확인, 공급자 시점과 종가 충돌, 12/7 vs 12/4 prints, 옵션체인 exact IDs/실제 multiplier/quote validity/권리 검증; 6~40만원 범위 비용과 순익/현물 비교 검증. 스프레드 후보 15% 및 vol/OI 기준 미승인; 가격이 싸도 강제 거래 금지. 실제 만기 12/11 및 12/18, DTE·장중 cutoff 별도. A: 사용자 변경 방향 통합/정식 freeze 전 정책 검토, dashboard research WATCH/HOLD 표시 only if rights/schema approved; B dashboard no edit. 예산 상한 변경만 승인, 거래 가능/수익성/모델 개정/실행 승인 아님. 10개 연구 후보로 5+5 유지, 자동 매매 없음.
