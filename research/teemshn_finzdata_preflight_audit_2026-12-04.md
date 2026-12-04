# FinzData 인증 전 점검 및 C 자료 감사 phase 4 — 2026-12-04 KST

## 직접 검증 결과 / HOLD
- 공식 REST OpenAPI `https://api.finzdata.com/openapi.json` GET HTTP 200. `GET /v1/options/eod` 실제 파라미터: ticker(required), start, end, expiry, right, format(default json), limit(default 100000, max 1000000). 200 response schema는 빈 객체: 계약/호가 필드, 페이지네이션, 시각, 체인 완전성은 미확정.
- `GET /v1/datasets` 무키 요청 HTTP 401. 무료 이메일 등록 및 X-API-Key 필요. 키 없음으로 실데이터 조회 중단, 2026 잠금 기간 옵션값 열람 없음. /v1/me는 규격 존재 확인.
- [상품 소개](https://finzdata.com/options-eod-data): 최근 12개월 EOD chain 무료, 더 긴 이력 유료, bid/ask·OI·IV·Greeks·volume 주장.
- [데이터 카탈로그](https://finzdata.com/datasets): 별도 EOD chain 설명 2026-08 이후, date/underlying/expiration/strike/right/OI/IV. 두 문서의 범위 및 필드 차이. 동일 상품/엔드포인트의 실제 권한인지 검증 전 12개월 전 구간 확보 주장 금지.
- [가격/권리](https://finzdata.com/pricing), [공식 API 문서](https://finzdata.com/docs): 무료 카드 불필요, 일반 1000 calls/day, 개인 연구/백테스트; 재배포 별도 협의. 상품별 한도·팀/AI 처리·보관 권리 검토 필요. API는 X-API-Key 헤더로만 사용, 키는 로컬 환경변수로 관리. [공개 샘플](https://finzdata.com/samples)은 현물 OHLCV 분봉이며 검증에 필요한 옵션 호가 샘플이 아니다. 잠금 기간 보호를 위해 다운로드하지 않음.
- 비용 0, 원자료 저장 없음. A/B 성과 미열람, 모델 변경 없음. 본 시점 FinzData 후보, 실제 수익률 HOLD.

## C 준비 코드 (Linux/Unix, Python 3 stdlib)
- `research/code/teemshn_finzdata_preflight.py` 기본 공개 OpenAPI만; `--authenticated`는 /v1/me, /v1/datasets HTTP 상태만, 응답·키 출력하지 않음. 계정이 없는 경우 HOLD_NO_KEY, API 호출 0.
- 계정의 실제 무료 entitlement/remaining shared quota는 사용자 계정에서 별도 확인한다. 상품 제공 범위, 자료 사용/저장/팀 공유·AI 처리 권리 확인 후에만 exploratory sample 사용. 사용자 직접 무료 가입: https://finzdata.com/docs (Get free API key). 비밀번호/키를 Chat 또는 GitHub에 업로드 금지. 가입/키 발급은 사용자의 일이며 자동 결제/가입 없음.
- `--authenticated --sample-date 2026-12-01 --rights-reviewed --quota-confirmed` (또는 12-02/03): 7종목 순차 1회, 메타데이터 요청 2회 포함 최대 9, 재시도 0, 15초 wall clock, 5분 회차 제한, bounded 10MiB 응답/요청. 401/403/429/네트워크/비정상 스키마에서 중단. 리디렉션 거절, 키를 URL에 포함하지 않음. 데이터 날짜 고정, 다른 종목/날짜는 HOLD_SCOPE. 2026 잠금 평가 및 2024/25 역사 모델 데이터 접근 기능이 아님. 해당 가상 범위의 요청에서 반환된 원시값은 메모리에만 있고 파일화·공유 없음; 산술 유효 수치 집계 및 결측 필드만 출력. 실제 응답이 CSV 이외거나 스키마 달라지면 HOLD.
- 지정 한도 도달, 중복, 계약/OI 시점 정보 및 quote size 미확정은 데이터 적격성 HOLD. 10000 rows 미만도 전체 chain 증거가 아님. EOD 호가·OI를 16:00 ET cutoff 당시 공개 정보로 가정 금지. 수치 유효성은 체결·PIT·완전성 보장 아님. 출시 이후 향후 전향적 수집 기능과 스케줄은 별도.
- `research/code/test_teemshn_finzdata_preflight.py`: python3 -m unittest -v test_teemshn_finzdata_preflight (동일 디렉터리); 가상 fixture 12/12 실행 통과; 실 API 인증 시험 0건. 무키 authenticated 실행은 HOLD_NO_KEY/requests:0 확인. 
- 다음 실제 증거: 7종목×탐색일 파일드 scope, row 수/quote 수량/quote timestamp, OI as-of 및 공표시점, 데이터 완전성 증명, 계약승수/조정, 권리 확인. EOD만으로 개장 후 5분 진입 및 장중 bid 청산은 검증 불가. A/B 공통 주간 규격·2026 독립 잠금 유지.
