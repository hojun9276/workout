// 기본 종목 목록. 그림: open-exercise-illustrations(CC0)를 참고해 AI로 새로 생성
const BASE_EXERCISES = [
{
"id": "e001",
"name": "바벨 벤치프레스",
"part": "가슴",
"tool": "바벨",
"type": "w",
"en": "Barbell Bench Press - Medium Grip",
"img": 0
},
{
"id": "e002",
"name": "인클라인 바벨 벤치프레스",
"part": "가슴",
"tool": "바벨",
"type": "w",
"en": "Barbell Incline Bench Press - Medium Grip",
"img": 0
},
{
"id": "e003",
"name": "디클라인 바벨 벤치프레스",
"part": "가슴",
"tool": "바벨",
"type": "w",
"en": "Decline Barbell Bench Press",
"img": 0
},
{
"id": "e004",
"name": "덤벨 벤치프레스",
"part": "가슴",
"tool": "덤벨",
"type": "w",
"en": "Dumbbell Bench Press",
"img": 1
},
{
"id": "e005",
"name": "인클라인 덤벨 벤치프레스",
"part": "가슴",
"tool": "덤벨",
"type": "w",
"en": "Incline Dumbbell Press",
"img": 1
},
{
"id": "e006",
"name": "디클라인 덤벨 프레스",
"part": "가슴",
"tool": "덤벨",
"type": "w",
"en": "Decline Dumbbell Bench Press",
"img": 0
},
{
"id": "e007",
"name": "덤벨 플라이",
"part": "가슴",
"tool": "덤벨",
"type": "w",
"en": "Dumbbell Flyes",
"img": 0
},
{
"id": "e008",
"name": "인클라인 덤벨 플라이",
"part": "가슴",
"tool": "덤벨",
"type": "w",
"en": "Incline Dumbbell Flyes",
"img": 0
},
{
"id": "e009",
"name": "덤벨 풀오버",
"part": "가슴",
"tool": "덤벨",
"type": "w",
"en": "Straight-Arm Dumbbell Pullover",
"img": 0
},
{
"id": "e010",
"name": "벤치프레스 머신",
"part": "가슴",
"tool": "머신",
"type": "w",
"en": "Machine Bench Press",
"img": 1
},
{
"id": "e011",
"name": "인클라인 체스트 프레스 머신",
"part": "가슴",
"tool": "머신",
"type": "w",
"en": "Leverage Incline Chest Press",
"img": 0
},
{
"id": "e012",
"name": "디클라인 체스트 프레스 머신",
"part": "가슴",
"tool": "머신",
"type": "w",
"en": "Leverage Decline Chest Press",
"img": 0
},
{
"id": "e013",
"name": "펙덱 플라이",
"part": "가슴",
"tool": "머신",
"type": "w",
"en": "Butterfly",
"img": 0
},
{
"id": "e014",
"name": "스미스머신 벤치프레스",
"part": "가슴",
"tool": "스미스머신",
"type": "w",
"en": "Smith Machine Bench Press",
"img": 0
},
{
"id": "e015",
"name": "스미스머신 인클라인 벤치프레스",
"part": "가슴",
"tool": "스미스머신",
"type": "w",
"en": "Smith Machine Incline Bench Press",
"img": 0
},
{
"id": "e016",
"name": "케이블 크로스오버",
"part": "가슴",
"tool": "케이블",
"type": "w",
"en": "Cable Crossover",
"img": 1
},
{
"id": "e017",
"name": "로우 케이블 크로스오버",
"part": "가슴",
"tool": "케이블",
"type": "w",
"en": "Low Cable Crossover",
"img": 0
},
{
"id": "e018",
"name": "인클라인 케이블 플라이",
"part": "가슴",
"tool": "케이블",
"type": "w",
"en": "Incline Cable Flye",
"img": 0
},
{
"id": "e019",
"name": "케이블 체스트 프레스",
"part": "가슴",
"tool": "케이블",
"type": "w",
"en": "Cable Chest Press",
"img": 0
},
{
"id": "e020",
"name": "딥스 (가슴)",
"part": "가슴",
"tool": "맨몸",
"type": "r",
"en": "Dips - Chest Version",
"img": 0
},
{
"id": "e021",
"name": "푸시업",
"part": "가슴",
"tool": "맨몸",
"type": "r",
"en": "Pushups",
"img": 0
},
{
"id": "e022",
"name": "와이드 푸시업",
"part": "가슴",
"tool": "맨몸",
"type": "r",
"en": "Push-Up Wide",
"img": 0
},
{
"id": "e023",
"name": "디클라인 푸시업",
"part": "가슴",
"tool": "맨몸",
"type": "r",
"en": "Push-Ups With Feet Elevated",
"img": 0
},
{
"id": "e024",
"name": "인클라인 푸시업",
"part": "가슴",
"tool": "맨몸",
"type": "r",
"en": "Incline Push-Up",
"img": 0
},
{
"id": "e025",
"name": "바벨 데드리프트",
"part": "등",
"tool": "바벨",
"type": "w",
"en": "Barbell Deadlift",
"img": 0
},
{
"id": "e026",
"name": "바벨 로우",
"part": "등",
"tool": "바벨",
"type": "w",
"en": "Bent Over Barbell Row",
"img": 0
},
{
"id": "e027",
"name": "언더그립 바벨 로우",
"part": "등",
"tool": "바벨",
"type": "w",
"en": "Reverse Grip Bent-Over Rows",
"img": 0
},
{
"id": "e028",
"name": "티바 로우",
"part": "등",
"tool": "바벨",
"type": "w",
"en": "T-Bar Row with Handle",
"img": 0
},
{
"id": "e029",
"name": "랙 풀",
"part": "등",
"tool": "바벨",
"type": "w",
"en": "Rack Pulls",
"img": 0
},
{
"id": "e030",
"name": "바벨 슈러그",
"part": "등",
"tool": "바벨",
"type": "w",
"en": "Barbell Shrug",
"img": 0
},
{
"id": "e031",
"name": "원암 덤벨 로우",
"part": "등",
"tool": "덤벨",
"type": "w",
"en": "One-Arm Dumbbell Row",
"img": 0
},
{
"id": "e032",
"name": "덤벨 로우",
"part": "등",
"tool": "덤벨",
"type": "w",
"en": "Bent Over Two-Dumbbell Row",
"img": 0
},
{
"id": "e033",
"name": "인클라인 덤벨 로우",
"part": "등",
"tool": "덤벨",
"type": "w",
"en": "Dumbbell Incline Row",
"img": 0
},
{
"id": "e034",
"name": "덤벨 슈러그",
"part": "등",
"tool": "덤벨",
"type": "w",
"en": "Dumbbell Shrug",
"img": 0
},
{
"id": "e035",
"name": "랫풀다운",
"part": "등",
"tool": "케이블",
"type": "w",
"en": "Wide-Grip Lat Pulldown",
"img": 1
},
{
"id": "e036",
"name": "클로즈그립 랫풀다운",
"part": "등",
"tool": "케이블",
"type": "w",
"en": "Close-Grip Front Lat Pulldown",
"img": 0
},
{
"id": "e037",
"name": "언더그립 랫풀다운",
"part": "등",
"tool": "케이블",
"type": "w",
"en": "Underhand Cable Pulldowns",
"img": 0
},
{
"id": "e038",
"name": "브이바 랫풀다운",
"part": "등",
"tool": "케이블",
"type": "w",
"en": "V-Bar Pulldown",
"img": 0
},
{
"id": "e039",
"name": "원암 랫풀다운",
"part": "등",
"tool": "케이블",
"type": "w",
"en": "One Arm Lat Pulldown",
"img": 0
},
{
"id": "e040",
"name": "스트레이트 암 풀다운",
"part": "등",
"tool": "케이블",
"type": "w",
"en": "Straight-Arm Pulldown",
"img": 0
},
{
"id": "e041",
"name": "시티드 케이블 로우",
"part": "등",
"tool": "케이블",
"type": "w",
"en": "Seated Cable Rows",
"img": 1
},
{
"id": "e042",
"name": "원암 시티드 케이블 로우",
"part": "등",
"tool": "케이블",
"type": "w",
"en": "Seated One-arm Cable Pulley Rows",
"img": 0
},
{
"id": "e043",
"name": "체스트 서포티드 티바 로우",
"part": "등",
"tool": "머신",
"type": "w",
"en": "Lying T-Bar Row",
"img": 1
},
{
"id": "e044",
"name": "하이 로우 머신",
"part": "등",
"tool": "머신",
"type": "w",
"en": "Leverage High Row",
"img": 0
},
{
"id": "e045",
"name": "시티드 로우 머신",
"part": "등",
"tool": "머신",
"type": "w",
"en": "Leverage Iso Row",
"img": 0
},
{
"id": "e046",
"name": "스미스머신 바벨 로우",
"part": "등",
"tool": "스미스머신",
"type": "w",
"en": "Smith Machine Bent Over Row",
"img": 0
},
{
"id": "e047",
"name": "풀업",
"part": "등",
"tool": "맨몸",
"type": "r",
"en": "Pullups",
"img": 0
},
{
"id": "e048",
"name": "친업",
"part": "등",
"tool": "맨몸",
"type": "r",
"en": "Chin-Up",
"img": 0
},
{
"id": "e049",
"name": "밴드 어시스트 풀업",
"part": "등",
"tool": "기타",
"type": "r",
"en": "Band Assisted Pull-Up",
"img": 0
},
{
"id": "e050",
"name": "인버티드 로우",
"part": "등",
"tool": "맨몸",
"type": "r",
"en": "Inverted Row",
"img": 0
},
{
"id": "e051",
"name": "백 익스텐션",
"part": "등",
"tool": "기타",
"type": "r",
"en": "Hyperextensions (Back Extensions)",
"img": 0
},
{
"id": "e052",
"name": "오버헤드 프레스",
"part": "어깨",
"tool": "바벨",
"type": "w",
"en": "Standing Military Press",
"img": 0
},
{
"id": "e053",
"name": "시티드 바벨 숄더 프레스",
"part": "어깨",
"tool": "바벨",
"type": "w",
"en": "Seated Barbell Military Press",
"img": 0
},
{
"id": "e054",
"name": "바벨 업라이트 로우",
"part": "어깨",
"tool": "바벨",
"type": "w",
"en": "Upright Barbell Row",
"img": 0
},
{
"id": "e055",
"name": "푸시 프레스",
"part": "어깨",
"tool": "바벨",
"type": "w",
"en": "Push Press",
"img": 0
},
{
"id": "e056",
"name": "덤벨 숄더 프레스",
"part": "어깨",
"tool": "덤벨",
"type": "w",
"en": "Dumbbell Shoulder Press",
"img": 0
},
{
"id": "e057",
"name": "아놀드 프레스",
"part": "어깨",
"tool": "덤벨",
"type": "w",
"en": "Arnold Dumbbell Press",
"img": 0
},
{
"id": "e058",
"name": "덤벨 레터럴 레이즈",
"part": "어깨",
"tool": "덤벨",
"type": "w",
"en": "Side Lateral Raise",
"img": 1
},
{
"id": "e059",
"name": "시티드 사이드 레터럴 레이즈",
"part": "어깨",
"tool": "덤벨",
"type": "w",
"en": "Seated Side Lateral Raise",
"img": 0
},
{
"id": "e060",
"name": "덤벨 프론트 레이즈",
"part": "어깨",
"tool": "덤벨",
"type": "w",
"en": "Front Dumbbell Raise",
"img": 0
},
{
"id": "e061",
"name": "벤트오버 리어 델트 플라이",
"part": "어깨",
"tool": "덤벨",
"type": "w",
"en": "Reverse Flyes",
"img": 0
},
{
"id": "e062",
"name": "덤벨 업라이트 로우",
"part": "어깨",
"tool": "덤벨",
"type": "w",
"en": "Standing Dumbbell Upright Row",
"img": 0
},
{
"id": "e063",
"name": "숄더 프레스 머신",
"part": "어깨",
"tool": "머신",
"type": "w",
"en": "Machine Shoulder (Military) Press",
"img": 1
},
{
"id": "e064",
"name": "리어 델토이드 플라이 머신",
"part": "어깨",
"tool": "머신",
"type": "w",
"en": "Reverse Machine Flyes",
"img": 1
},
{
"id": "e065",
"name": "스미스머신 숄더 프레스",
"part": "어깨",
"tool": "스미스머신",
"type": "w",
"en": "Smith Machine Overhead Shoulder Press",
"img": 0
},
{
"id": "e066",
"name": "케이블 레터럴 레이즈",
"part": "어깨",
"tool": "케이블",
"type": "w",
"en": "Cable Seated Lateral Raise",
"img": 1
},
{
"id": "e067",
"name": "케이블 프론트 레이즈",
"part": "어깨",
"tool": "케이블",
"type": "w",
"en": "Front Cable Raise",
"img": 0
},
{
"id": "e068",
"name": "케이블 리어 델트 플라이",
"part": "어깨",
"tool": "케이블",
"type": "w",
"en": "Cable Rear Delt Fly",
"img": 0
},
{
"id": "e069",
"name": "페이스 풀",
"part": "어깨",
"tool": "케이블",
"type": "w",
"en": "Face Pull",
"img": 0
},
{
"id": "e070",
"name": "케이블 외회전",
"part": "어깨",
"tool": "케이블",
"type": "w",
"en": "External Rotation with Cable",
"img": 0
},
{
"id": "e071",
"name": "플레이트 프론트 레이즈",
"part": "어깨",
"tool": "기타",
"type": "w",
"en": "Front Plate Raise",
"img": 0
},
{
"id": "e072",
"name": "바벨 백스쿼트",
"part": "하체",
"tool": "바벨",
"type": "w",
"en": "Barbell Squat",
"img": 1
},
{
"id": "e073",
"name": "프론트 스쿼트",
"part": "하체",
"tool": "바벨",
"type": "w",
"en": "Front Barbell Squat",
"img": 0
},
{
"id": "e074",
"name": "박스 스쿼트",
"part": "하체",
"tool": "바벨",
"type": "w",
"en": "Box Squat",
"img": 0
},
{
"id": "e075",
"name": "루마니안 데드리프트",
"part": "하체",
"tool": "바벨",
"type": "w",
"en": "Romanian Deadlift",
"img": 0
},
{
"id": "e076",
"name": "스모 데드리프트",
"part": "하체",
"tool": "바벨",
"type": "w",
"en": "Sumo Deadlift",
"img": 0
},
{
"id": "e077",
"name": "굿모닝",
"part": "하체",
"tool": "바벨",
"type": "w",
"en": "Good Morning",
"img": 0
},
{
"id": "e078",
"name": "바벨 런지",
"part": "하체",
"tool": "바벨",
"type": "w",
"en": "Barbell Lunge",
"img": 0
},
{
"id": "e079",
"name": "바벨 워킹 런지",
"part": "하체",
"tool": "바벨",
"type": "w",
"en": "Barbell Walking Lunge",
"img": 0
},
{
"id": "e080",
"name": "바벨 힙 쓰러스트",
"part": "하체",
"tool": "바벨",
"type": "w",
"en": "Barbell Hip Thrust",
"img": 0
},
{
"id": "e081",
"name": "바벨 글루트 브릿지",
"part": "하체",
"tool": "바벨",
"type": "w",
"en": "Barbell Glute Bridge",
"img": 0
},
{
"id": "e082",
"name": "트랩바 데드리프트",
"part": "하체",
"tool": "기타",
"type": "w",
"en": "Trap Bar Deadlift",
"img": 0
},
{
"id": "e083",
"name": "고블릿 스쿼트",
"part": "하체",
"tool": "덤벨",
"type": "w",
"en": "Goblet Squat",
"img": 0
},
{
"id": "e084",
"name": "덤벨 스쿼트",
"part": "하체",
"tool": "덤벨",
"type": "w",
"en": "Dumbbell Squat",
"img": 0
},
{
"id": "e085",
"name": "덤벨 와이드 스쿼트",
"part": "하체",
"tool": "덤벨",
"type": "w",
"en": "Plie Dumbbell Squat",
"img": 0
},
{
"id": "e086",
"name": "덤벨 불가리안 스플릿 스쿼트",
"part": "하체",
"tool": "덤벨",
"type": "w",
"en": "Split Squat with Dumbbells",
"img": 1
},
{
"id": "e087",
"name": "덤벨 런지",
"part": "하체",
"tool": "덤벨",
"type": "w",
"en": "Dumbbell Lunges",
"img": 0
},
{
"id": "e088",
"name": "덤벨 리버스 런지",
"part": "하체",
"tool": "덤벨",
"type": "w",
"en": "Dumbbell Rear Lunge",
"img": 0
},
{
"id": "e089",
"name": "덤벨 스텝업",
"part": "하체",
"tool": "덤벨",
"type": "w",
"en": "Dumbbell Step Ups",
"img": 0
},
{
"id": "e090",
"name": "덤벨 루마니안 데드리프트",
"part": "하체",
"tool": "덤벨",
"type": "w",
"en": "Stiff-Legged Dumbbell Deadlift",
"img": 0
},
{
"id": "e091",
"name": "레그 프레스",
"part": "하체",
"tool": "머신",
"type": "w",
"en": "Leg Press",
"img": 0
},
{
"id": "e092",
"name": "핵 스쿼트 머신",
"part": "하체",
"tool": "머신",
"type": "w",
"en": "Hack Squat",
"img": 1
},
{
"id": "e093",
"name": "레그 익스텐션",
"part": "하체",
"tool": "머신",
"type": "w",
"en": "Leg Extensions",
"img": 0
},
{
"id": "e094",
"name": "레그 컬",
"part": "하체",
"tool": "머신",
"type": "w",
"en": "Lying Leg Curls",
"img": 1
},
{
"id": "e095",
"name": "시티드 레그 컬",
"part": "하체",
"tool": "머신",
"type": "w",
"en": "Seated Leg Curl",
"img": 0
},
{
"id": "e096",
"name": "스탠딩 레그 컬",
"part": "하체",
"tool": "머신",
"type": "w",
"en": "Standing Leg Curl",
"img": 0
},
{
"id": "e097",
"name": "힙 어브덕션 머신",
"part": "하체",
"tool": "머신",
"type": "w",
"en": "Thigh Abductor",
"img": 0
},
{
"id": "e098",
"name": "힙 어덕션 머신",
"part": "하체",
"tool": "머신",
"type": "w",
"en": "Thigh Adductor",
"img": 0
},
{
"id": "e099",
"name": "스탠딩 카프 레이즈",
"part": "하체",
"tool": "머신",
"type": "w",
"en": "Standing Calf Raises",
"img": 0
},
{
"id": "e100",
"name": "시티드 카프 레이즈",
"part": "하체",
"tool": "머신",
"type": "w",
"en": "Seated Calf Raise",
"img": 0
},
{
"id": "e101",
"name": "레그프레스 카프 레이즈",
"part": "하체",
"tool": "머신",
"type": "w",
"en": "Calf Press On The Leg Press Machine",
"img": 0
},
{
"id": "e102",
"name": "스미스머신 스쿼트",
"part": "하체",
"tool": "스미스머신",
"type": "w",
"en": "Smith Machine Squat",
"img": 0
},
{
"id": "e103",
"name": "스미스머신 불가리안 스플릿 스쿼트",
"part": "하체",
"tool": "스미스머신",
"type": "w",
"en": "Smith Single-Leg Split Squat",
"img": 0
},
{
"id": "e104",
"name": "케이블 킥백",
"part": "하체",
"tool": "케이블",
"type": "w",
"en": "One-Legged Cable Kickback",
"img": 0
},
{
"id": "e105",
"name": "케이블 풀 스루",
"part": "하체",
"tool": "케이블",
"type": "w",
"en": "Pull Through",
"img": 0
},
{
"id": "e106",
"name": "맨몸 스쿼트",
"part": "하체",
"tool": "맨몸",
"type": "r",
"en": "Bodyweight Squat",
"img": 0
},
{
"id": "e107",
"name": "점프 스쿼트",
"part": "하체",
"tool": "맨몸",
"type": "r",
"en": "Freehand Jump Squat",
"img": 0
},
{
"id": "e108",
"name": "맨몸 워킹 런지",
"part": "하체",
"tool": "맨몸",
"type": "r",
"en": "Bodyweight Walking Lunge",
"img": 0
},
{
"id": "e109",
"name": "맨몸 스플릿 스쿼트",
"part": "하체",
"tool": "맨몸",
"type": "r",
"en": "Alternating Split Squat Jumps",
"img": 0
},
{
"id": "e110",
"name": "싱글 레그 글루트 브릿지",
"part": "하체",
"tool": "맨몸",
"type": "r",
"en": "Single Leg Glute Bridge",
"img": 0
},
{
"id": "e111",
"name": "글루트 킥백",
"part": "하체",
"tool": "맨몸",
"type": "r",
"en": "Glute Kickback",
"img": 0
},
{
"id": "e112",
"name": "바벨 컬",
"part": "팔",
"tool": "바벨",
"type": "w",
"en": "Barbell Curl",
"img": 0
},
{
"id": "e113",
"name": "이지바 컬",
"part": "팔",
"tool": "바벨",
"type": "w",
"en": "EZ-Bar Curl",
"img": 0
},
{
"id": "e114",
"name": "바벨 프리처 컬",
"part": "팔",
"tool": "바벨",
"type": "w",
"en": "Preacher Curl",
"img": 0
},
{
"id": "e115",
"name": "리버스 바벨 컬",
"part": "팔",
"tool": "바벨",
"type": "w",
"en": "Reverse Barbell Curl",
"img": 0
},
{
"id": "e116",
"name": "스파이더 컬",
"part": "팔",
"tool": "바벨",
"type": "w",
"en": "Spider Curl",
"img": 0
},
{
"id": "e117",
"name": "클로즈그립 벤치프레스",
"part": "팔",
"tool": "바벨",
"type": "w",
"en": "Close-Grip Barbell Bench Press",
"img": 0
},
{
"id": "e118",
"name": "라잉 트라이셉스 익스텐션",
"part": "팔",
"tool": "바벨",
"type": "w",
"en": "EZ-Bar Skullcrusher",
"img": 0
},
{
"id": "e119",
"name": "바벨 리스트 컬",
"part": "팔",
"tool": "바벨",
"type": "w",
"en": "Palms-Up Barbell Wrist Curl Over A Bench",
"img": 0
},
{
"id": "e120",
"name": "덤벨 컬",
"part": "팔",
"tool": "덤벨",
"type": "w",
"en": "Dumbbell Bicep Curl",
"img": 0
},
{
"id": "e121",
"name": "얼터네이트 덤벨 컬",
"part": "팔",
"tool": "덤벨",
"type": "w",
"en": "Dumbbell Alternate Bicep Curl",
"img": 0
},
{
"id": "e122",
"name": "해머 컬",
"part": "팔",
"tool": "덤벨",
"type": "w",
"en": "Hammer Curls",
"img": 0
},
{
"id": "e123",
"name": "인클라인 덤벨 컬",
"part": "팔",
"tool": "덤벨",
"type": "w",
"en": "Incline Dumbbell Curl",
"img": 0
},
{
"id": "e124",
"name": "컨센트레이션 컬",
"part": "팔",
"tool": "덤벨",
"type": "w",
"en": "Concentration Curls",
"img": 0
},
{
"id": "e125",
"name": "덤벨 프리처 컬",
"part": "팔",
"tool": "덤벨",
"type": "w",
"en": "One Arm Dumbbell Preacher Curl",
"img": 0
},
{
"id": "e126",
"name": "덤벨 오버헤드 트라이셉스 익스텐션",
"part": "팔",
"tool": "덤벨",
"type": "w",
"en": "Standing Dumbbell Triceps Extension",
"img": 0
},
{
"id": "e127",
"name": "덤벨 킥백",
"part": "팔",
"tool": "덤벨",
"type": "w",
"en": "Tricep Dumbbell Kickback",
"img": 0
},
{
"id": "e128",
"name": "프리처 컬 머신",
"part": "팔",
"tool": "머신",
"type": "w",
"en": "Machine Preacher Curls",
"img": 0
},
{
"id": "e129",
"name": "트라이셉스 익스텐션 머신",
"part": "팔",
"tool": "머신",
"type": "w",
"en": "Machine Triceps Extension",
"img": 0
},
{
"id": "e130",
"name": "케이블 컬",
"part": "팔",
"tool": "케이블",
"type": "w",
"en": "Standing Biceps Cable Curl",
"img": 1
},
{
"id": "e131",
"name": "케이블 해머 컬",
"part": "팔",
"tool": "케이블",
"type": "w",
"en": "Cable Hammer Curls - Rope Attachment",
"img": 0
},
{
"id": "e132",
"name": "케이블 푸시 다운",
"part": "팔",
"tool": "케이블",
"type": "w",
"en": "Triceps Pushdown",
"img": 1
},
{
"id": "e133",
"name": "로프 푸시다운",
"part": "팔",
"tool": "케이블",
"type": "w",
"en": "Triceps Pushdown - Rope Attachment",
"img": 0
},
{
"id": "e134",
"name": "케이블 트라이셉 익스텐션",
"part": "팔",
"tool": "케이블",
"type": "w",
"en": "Cable Rope Overhead Triceps Extension",
"img": 1
},
{
"id": "e135",
"name": "벤치 딥스",
"part": "팔",
"tool": "맨몸",
"type": "r",
"en": "Bench Dips",
"img": 0
},
{
"id": "e136",
"name": "딥스 (삼두)",
"part": "팔",
"tool": "맨몸",
"type": "r",
"en": "Dips - Triceps Version",
"img": 0
},
{
"id": "e137",
"name": "크런치",
"part": "복근",
"tool": "맨몸",
"type": "r",
"en": "Crunches",
"img": 0
},
{
"id": "e138",
"name": "리버스 크런치",
"part": "복근",
"tool": "맨몸",
"type": "r",
"en": "Reverse Crunch",
"img": 0
},
{
"id": "e139",
"name": "디클라인 크런치",
"part": "복근",
"tool": "맨몸",
"type": "r",
"en": "Decline Crunch",
"img": 0
},
{
"id": "e140",
"name": "바이시클 크런치",
"part": "복근",
"tool": "맨몸",
"type": "r",
"en": "Air Bike",
"img": 0
},
{
"id": "e141",
"name": "싯업",
"part": "복근",
"tool": "맨몸",
"type": "r",
"en": "Sit-Up",
"img": 0
},
{
"id": "e142",
"name": "행잉 레그 레이즈",
"part": "복근",
"tool": "맨몸",
"type": "r",
"en": "Hanging Leg Raise",
"img": 0
},
{
"id": "e143",
"name": "라잉 레그 레이즈",
"part": "복근",
"tool": "맨몸",
"type": "r",
"en": "Flat Bench Lying Leg Raise",
"img": 0
},
{
"id": "e144",
"name": "캡틴스 체어 니 레이즈",
"part": "복근",
"tool": "기타",
"type": "r",
"en": "Knee/Hip Raise On Parallel Bars",
"img": 0
},
{
"id": "e145",
"name": "러시안 트위스트",
"part": "복근",
"tool": "맨몸",
"type": "r",
"en": "Russian Twist",
"img": 0
},
{
"id": "e146",
"name": "데드버그",
"part": "복근",
"tool": "맨몸",
"type": "r",
"en": "Dead Bug",
"img": 0
},
{
"id": "e147",
"name": "앱 롤아웃",
"part": "복근",
"tool": "기타",
"type": "r",
"en": "Ab Roller",
"img": 0
},
{
"id": "e148",
"name": "플랭크",
"part": "복근",
"tool": "맨몸",
"type": "t",
"en": "Plank",
"img": 0
},
{
"id": "e149",
"name": "사이드 플랭크",
"part": "복근",
"tool": "맨몸",
"type": "t",
"en": "Side Bridge",
"img": 0
},
{
"id": "e150",
"name": "케이블 크런치",
"part": "복근",
"tool": "케이블",
"type": "w",
"en": "Cable Crunch",
"img": 1
},
{
"id": "e151",
"name": "케이블 우드찹",
"part": "복근",
"tool": "케이블",
"type": "w",
"en": "Standing Cable Wood Chop",
"img": 0
},
{
"id": "e152",
"name": "크런치 머신",
"part": "복근",
"tool": "머신",
"type": "w",
"en": "Ab Crunch Machine",
"img": 0
},
{
"id": "e153",
"name": "트레드밀",
"part": "유산소",
"tool": "머신",
"type": "c",
"en": "Running, Treadmill",
"img": 1
},
{
"id": "e154",
"name": "트레드밀 걷기",
"part": "유산소",
"tool": "머신",
"type": "c",
"en": "Walking, Treadmill",
"img": 0
},
{
"id": "e155",
"name": "실내 자전거",
"part": "유산소",
"tool": "머신",
"type": "c",
"en": "Bicycling, Stationary",
"img": 0
},
{
"id": "e156",
"name": "일립티컬",
"part": "유산소",
"tool": "머신",
"type": "c",
"en": "Elliptical Trainer",
"img": 0
},
{
"id": "e157",
"name": "스텝밀",
"part": "유산소",
"tool": "머신",
"type": "c",
"en": "Step Mill",
"img": 1
},
{
"id": "e158",
"name": "로잉머신",
"part": "유산소",
"tool": "머신",
"type": "c",
"en": "Rowing, Stationary",
"img": 0
},
{
"id": "e159",
"name": "줄넘기",
"part": "유산소",
"tool": "기타",
"type": "c",
"en": "Rope Jumping",
"img": 0
},
{
"id": "e160",
"name": "버피",
"part": "유산소",
"tool": "맨몸",
"type": "r",
"en": "Burpees",
"img": 0
},
{
"id": "e161",
"name": "팔 벌려 뛰기",
"part": "유산소",
"tool": "맨몸",
"type": "r",
"en": "Jumping Jacks",
"img": 0
},
{
"id": "e162",
"name": "야외 달리기",
"part": "유산소",
"tool": "맨몸",
"type": "c",
"en": "Running, Outdoor",
"img": 0
},
{
"id": "e163",
"name": "야외 걷기",
"part": "유산소",
"tool": "맨몸",
"type": "c",
"en": "Walking, Outdoor",
"img": 0
}
];
