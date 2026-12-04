# B 최근 데이터 접근성 시험 2026-12-04 (P1 preflight)
- 2026-12-04 KST, 미국 12-04 정규장 개장 전. 작업 당시 HEAD 89e90335d80c60777b104100fbf231b26d4048a7. C의 2026-01-02~11-30 평가결과와 A 결과 미열람. 최근 출처 접근성 시험만. 정확한 조회 초·분 미기록; 제공 시각도 불완전. 원시 시세 미커밋.
- OptionScout: AAPL, TSLA, RGTI, SMR, ACHR 실제 페이지 열람 성공, 12-03 ET 표시, 근월 일부 계약의 bid/ask, OI, volume, IV, delta 확인. 5/7은 시세 페이지 접근 확인이지 동일 16:00 cutoff 검증 아님. AAPL/TSLA는 가까운 두 만기가 12-04/12-07로 표시되어 12-11 핵심 주간 만기 전량 미확보. RGTI·SMR·ACHR는 12-11 표 일부 확인. BAC 검색 결과 12-03, 직접 열람은 12-04 날짜 및 거래량 표시로 바뀜; 정확 관측시각 불명, 12-03 기준 결합 보류. QUBT OptionScout 열람 실패, ChartExchange 대체 페이지에서 12-03 장전 시각과 12-02 last 표시 일부 확인; 동일 기준시각/유효 호가 불명. QUBT·ACHR 연구 전용. OptionScout 자유 조회는 자동 수집/재배포 허용과 동일하지 않음.
- RGTI: OptionScout 내부 동일 날짜 다른 페이지의 spot 차이, Market Chameleon의 12-11 ATM IV와 OptionScout $12 call IV 차이. 서로 다른 계산 정의·시각 가능, 동기화 확인 전 점수·모형 ROI·실제 거래 성과 null. OptionScout 표에서 제한된 호가 스프레드/만기 손익분기 계산 자체 가능하지만 공용 저장소의 원시/파생 재배포 권한 미확인이라 값은 등록하지 않음. OI 공표시간·승수·호가수량·정확시각·full chain/Greek·계약 제한 미확인.
- Market Data Free Forever: 100 credits/day, up to 1 year, at least 24h delayed; historical chain per 1,000 option symbols/credit, live/delayed per symbol, cached per call (docs 2026-11-30). 102개 전수매일 자동 수집 보장 불가. 약관: 개인 접근만, 공유 폴더/공개 링크 금지, 다중계정 한도우회 금지, 공개 API만 자동 수집, 무료계정 유지 중 저장 허용, 거래소 파생자료 권리 별도. AAPL 공개 demo chain URL 직접 열람 시도 실패(응답/HTTP status 미확보). 인증·다운로드 실측 미완료. Free 계정 생성/결제 없음.
- Tradytics: API 전용 pricing docs에는 free 50 calls/day, 5/min, chain archive from 2026-11-06; options chain fields incl updated_at/underlying_price_at. 별도 free web plan FAQ에는 API/MCP 미포함 표시, rate limit 문서 일부는 Pro 기준. 실제 개발자 계정 entitlement 확인 필요. 비인증 RGTI chain URL 직접 열람 실패(응답/HTTP status 미확보). Free API의 실시간 접근/보존·공유 권한 미검증. 가입/결제/키 없음.
- Optionistics 12-02 historical chain 직접 열람 시 구독 요구; 무료 역사 체인 미확보. 검색 색인의 값만으로 자료 사용 금지.
- 신규 데이터 게이트 7개 모두 정식 예측/성과 HOLD. 전체 7개 정확 cutoff snapshot 0, 공개 12-03 날짜 표시 표 5, 시점 충돌 1, 대체 부분 1. 자동 수집, 7종목 full chain, 계정 인증, 예측·실제 옵션 수익/백테스트, 102개 확대 미실행. 
## URL
- https://optionscout.ai/option-chain/aapl ; https://optionscout.ai/option-chain/tsla ; https://optionscout.ai/option-chain/bac ; https://optionscout.ai/option-chain/rgti ; https://optionscout.ai/option-chain/smr ; https://optionscout.ai/option-chain/achr ; https://optionscout.ai/option-chain/qubt
- https://chartexchange.com/symbol/nasdaq-qubt/optionchain/
- https://optionscout.ai/stocks/rgti ; https://marketchameleon.com/Overview/RGTI/OptionChain/
- https://www.marketdata.app/docs/account/free-accounts/ ; https://www.marketdata.app/docs/api/options/chain/ ; https://www.marketdata.app/terms/ ; https://www.marketdata.app/docs/api/authentication/
- https://api.marketdata.app/v1/options/chain/AAPL/?date=2026-12-02&expiration=2026-12-11&strikeLimit=2
- https://tradytics.com/docs/pricing ; https://tradytics.com/docs/coverage ; https://tradytics.com/docs/options-contracts/options-chain ; https://tradytics.com/learn/tradytics-free-plan
- https://tradytics.com/api/public/v1/options/chain?symbol=RGTI&date=2026-12-03&max_dte=12
- https://www.optionistics.com/quotes/stock-option-chains/RGTI?date=2026-12-02&expirations=0&expiry=2026-12-11&greeks=0&nonstd=-1&putcall=all&range=ntm
