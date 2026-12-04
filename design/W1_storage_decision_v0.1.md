# A — 원자료 저장 구조 적용 v0.1 (2026-12-04)
지시서 Gamma_Squeeze_Tracker_A_storage_review_instruction.md 적용. main e51db028a52545ff64395b1c93eb2a698317fb15, A baseline d16d08a28ba1154e41ae1e544e1d245738560a44. B/C 공용 리뷰, P1-R1, C 접근 감사 및 B coverage-only preflight의 raw_saved 필드 확인. B 최신 coverage 기록 9개 모두 false; 실제 원본 파일 존재/접근 미확인. 독립 모델/잠금 성과 미열람. 현 시점 설계·합성 프로토타입만, 실수집·실제 보관 권리 승인 아님.

## 결정
1안: 개인 PC의 비공유 JSON.gz 원본 + 요청키별 작은 JSON manifest, GitHub는 코드/공용 메타데이터/명시 허용된 결과와 자료 카탈로그. 별도 DB 없음. 필요 시 월별 JSONL 인덱스(재생성 가능), DuckDB/SQLite 읽기 전용 분석 계층. 사용자가 소유·통제하는 비동기화 경로 %LOCALAPPDATA%/GammaSqueezeTracker/private-data/ (실제 생성 안 됨). 공급자/plan 및 연구 split별 별도 저장 root. 원본은 절대 덮어쓰지 않음.
2안: 명시적으로 GitHub 보관·팀·GPT 처리 및 삭제 조건 충족하는 데이터만 별도 비공개 repo에 날짜별 작은 파일. repo 자체 미생성. Git history/clone 삭제 불보장, 만료/철회 자료 부적합. 공용 브랜치는 보안 경계 아님. R2는 권리 및 비용 차단 확인 후 대량 객체 대안, D1은 사용자 동기화/인덱스 단계만. Git LFS 미채택. 
공개 repo와 Workers에는 원자료/비공개 hash/경로/비밀키/봉인값 금지. 이미 공개된 집계도 C 권리 검토 pending, 추가 공개 gate. GitHub 일반 텍스트 읽기·쓰기 연결은 실측 성공, 큰 파일/gzip/LFS 및 B/C 다른 계정 접근 미검증. 개인 PC를 GPT가 바로 읽을 수 있다고 가정하지 않는다. A/B는 분석 코드 제출; 승인된 사용자 환경에서 실행, 공개 허용된 결과만 교환. 독립 평가 2026 Jan-Nov 별도 격리. 동결 전 A/B 결과 비교 금지.

## 공식 근거 (2026-12-04 조회)
- https://docs.github.com/en/repositories/creating-and-managing-repositories/repository-limits : .git 10GB 구조 권장 상한, 1MB object 권장, push 2GB enforced, directory 3000 권장. https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github : 1GB 이상적, 5GB 미만 강력 권장, 100MiB 파일 차단. https://docs.github.com/en/rest/repos/contents : API 파일/디렉터리 제한 별도. 
- https://docs.github.com/en/billing/concepts/product-billing/git-lfs : Free storage/download 10GiB 각각, 변경마다 full object, $0 budget overage block, 실제 owner budget 미확인. 대규모 이력에는 비적합.
- https://developers.cloudflare.com/r2/pricing/ : Standard 10GB-month, 1M Class A, 10M Class B 무료/월, 초과 과금. 계정 결제 설정과 hard cap 미확인 -> 미활성화.
- https://developers.cloudflare.com/d1/platform/limits/ 및 https://developers.cloudflare.com/d1/platform/pricing/ : Free DB당 500MB, 계정 5GB, 일 5M reads/100k writes. 원자료 보관 불필요.
- https://www.marketdata.app/terms/ (2026-11-26 갱신): 개인 장치 및 자신만 접근하는 cloud storage 조건부 가능, 제3자 공유 금지, exchange derived rights 별도. trial/paid->Free 또는 paid 종료시 해당 원본 및 백업 삭제; Free 계정 종료시 Free 데이터 삭제. 데이터베이스 복제·쿼터 우회 금지.
- https://tradytics.com/terms-and-conditions (2026-11-04 갱신): plan·provider terms, 개인 구독 공유 제한. 장기보존 및 GPT/클라우드 처리 명시 확인 필요. Cboe/FINRA/DoltHub 등 공식 접근 가능성은 확인했으나 재배포/보존 권리 별도; 아직 unknown.

## 권리 매트릭스 (운영 허가 아님)
| 공급원 | PC | GitHub private | GitHub public | 개인전용 cloud | GPT 처리 | A/B/C 공유 | 공개 파생 |
|---|---|---|---|---|---|---|---|
| Market Data raw | 조건부: 실제 plan/거래소 조건 확인 후 | unknown; 공유 repo deny | deny | 조건부 개인 전용, 구체적 R2 허가 미확인 | unknown | 타인 공유 deny; 동일 사용자 계정별 AI 처리 unknown | 거래소별 unknown |
| Tradytics raw | unknown | unknown | deny unless licensed | unknown | unknown | unknown/개인 구독 공유 금지 | unknown |
| FINRA/Cboe/DoltHub raw | unknown | unknown | unknown | unknown | unknown | unknown | unknown |
| synthetic generated | allow | allow | allow | allow | allow | allow | allow |
unknown/deny 모두 운영 차단. Market Data actual entitlement, trial end, retention, owner/user/processor, exchange rights, B/C access 확인 필요. 공개 집계도 예외 자동 승인 금지. 사용자 비용 0원 유지. 

## 규모 및 확장
계약당 500B, 종목당 500계약, 252 거래일/년, 21일/월 가정(비압축, 인덱스/이력/백업 제외):
| 종목/횟수 | 하루 MB | 월 MB | 연 GB | 3년 GB | 연 파일(종목별 1 raw) |
|---|---:|---:|---:|---:|---:|
|7 x 1|1.75|36.75|0.441|1.323|1764|
|7 x 4|7|147|1.764|5.292|7056|
|102 x 1|25.5|535.5|6.426|19.278|25704|
|102 x 4|102|2142|25.704|77.112|102816|
manifest도 같은 수, 정정/부분 응답은 추가. 4:1 압축 가정 시 연 0.110/0.441/1.607/6.426 GB (실측 아님). 102x1 비압축 1GB 약 40거래일, 5GB 197거래일; 4:1 약 157/785 거래일. Git .git 증가량은 payload와 다름. R2 10GB 표준 상시 보관 한도 근사: 102x1 비압축 약 392 거래일, 4:1 약 1568 거래일; 실제 GB-month 계산 별도. 로컬 무료 지속기간은 남은 디스크, rights 및 보존 만료 확인 전 미확정. 파일 수 때문에 단일 디렉터리 집적 금지. 월별 인덱스는 필요 시 생성.
호출 가정: 체인 1회/종목, 7/28 또는 102/408 요청/일, 공급자 credit 및 pagination 별도. B 이전 7 requests/7 credits 관측, plan 영구 무료 증거 아님. 102 전체 체인 일별 수집은 B의 80/100 credit 연구 예산 초과. 먼저 7종목, 현재 P1 10 requests/회차 포함 재시도·5분 제한, 401/403/429 중단. 새 관측만 수집, old request 재사용. 102 기본 데이터 배치 후 상위 후보만 심층 수집 검토.

## 실제 파일 계약 및 구현 상태
archive/ 아래 코드(공개 가능, dashboard/public 밖). prototype synthetic-only, non-synthetic provider/mode 차단. 원본 path raw/provider/dataset/session_date/ticker/snapshot_id.json.gz; manifest path manifests/provider/dataset/session_date/ticker/request_key.json. 요청키는 fixed fields ordered canonical JSON UTF-8 hash: provider,dataset,ticker,ET session date, observed slot, cutoff, scope, mode, schema_version,page scope. 실제 request scope는 endpoint/version/params/pagination canonical expansion 후 사용. 원본 exact bytes hash, prototype synthetic UTF-8 string only; production binary-byte fidelity/secret sanitation and request receipt need separate gate. Manifest stores rights ID, retention, append-only revisions, snapshot hashes/paths local-only, row count, retrieval time and run_id, correction link. File lock per request, exclusive raw write, atomic manifest replace; crash after raw write can leave orphan (recovery/purge needed); single-writer local prototype not distributed. Partial doesn't replace complete; explicit correction target, new observation distinct key; integrity mismatch stops. Production manifest must additionally record actual provider observed/as_of/initially_published/available timestamps or null/reason, retrieval/availability, exact sanitized scope, expected/unique/page count, plan, entitlement version, quotas, schema, rules commit and revocation/deletion receipt. No PIT claims from synthetic.
A defines contract and compiles permitted view, B collects or executes local model when rights confirmed, C verifies same approved snapshot/version and freeze controls; C not given restricted local hash or paths. User manually initiates. Actual device permission, cross-account rights and portability unknown. No automatic API calls, no live adapter. Current latest.json unchanged; only approved aggregate metadata/result payloads flow to exchange and existing dashboard loader, never raw. B/C common submission schema separate task.

## tests
Executed 15/15 in JS runtime, memory adapter and deterministic test hash substitute (not cryptographic). Node test file uses actual SHA256, disk smoke uses gzip/temporary files, both committed but NOT executed here. No real market/API/PC/GPT multi-account/browser tests. Tests: one synthetic acquisition; repeat acquisition zero calls; two model calculations same snapshot; duplicate idempotent; new observation miss; unknown rights block; revoked rights block; live provider blocked; partial cannot overwrite complete; changed data requires correction reference; correction appends new revision; partial initial not reused; row count mismatch; expired blocked; integrity mismatch blocked. Synthetic fixture auto cleanup code; actual expiration/physical deletion, plan revocation, crash recovery and provider-specific live adapter remain pending; blocked read != physical deletion.
Next single task: C rights/retention confirmation + B plan and existence check, then implement production local collection adapter only for allowed provider, test actual on user PC. No storage service account/billing/repo created.
Summary: local JSON.gz+manifest / DB not necessary / local free duration unknown (disk+rights) / raw cloud/GPT/share blocked until verified / next task rights/plan then PC test / user approval required for real collection, cloud, shared access and cost.
