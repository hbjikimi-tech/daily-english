// 생활영어 앱 - 표현 데이터
// categories: 상황별 카테고리 메타데이터
// phrases: 각 표현 (id, categoryId, ko, en)

const CATEGORIES = [
  { id: 'cafe', name: '카페', emoji: '☕' },
  { id: 'restaurant', name: '식당', emoji: '🍽️' },
  { id: 'shopping', name: '마트 · 쇼핑', emoji: '🛒' },
  { id: 'hospital', name: '병원 · 약국', emoji: '🏥' },
  { id: 'airport', name: '공항 · 여행', emoji: '✈️' },
  { id: 'transit', name: '대중교통', emoji: '🚌' },
  { id: 'phone', name: '전화 통화', emoji: '📞' },
  { id: 'direction', name: '길 찾기', emoji: '🧭' },
  { id: 'greeting', name: '인사 · 스몰톡', emoji: '👋' },
  { id: 'delivery', name: '온라인 쇼핑 · 배달', emoji: '📦' },
];

const PHRASES = [
  // 카페
  { id: 'cafe-1', categoryId: 'cafe', ko: '아이스 아메리카노 한 잔 주세요.', en: "I'll have an iced Americano, please." },
  { id: 'cafe-2', categoryId: 'cafe', ko: '사이즈는 톨로 주세요.', en: 'Tall size, please.' },
  { id: 'cafe-3', categoryId: 'cafe', ko: '여기서 드시나요, 포장하시나요?', en: 'For here or to go?' },
  { id: 'cafe-4', categoryId: 'cafe', ko: '포장이요.', en: 'To go, please.' },
  { id: 'cafe-5', categoryId: 'cafe', ko: '우유는 두유로 바꿀 수 있나요?', en: 'Can I get soy milk instead?' },
  { id: 'cafe-6', categoryId: 'cafe', ko: '이거 뜨거운 거 맞아요?', en: 'Is this hot?' },
  { id: 'cafe-7', categoryId: 'cafe', ko: '화장실이 어디예요?', en: "Where's the restroom?" },
  { id: 'cafe-8', categoryId: 'cafe', ko: '와이파이 비밀번호가 뭐예요?', en: "What's the Wi-Fi password?" },
  { id: 'cafe-9', categoryId: 'cafe', ko: '카드로 계산할게요.', en: "I'll pay by card." },
  { id: 'cafe-10', categoryId: 'cafe', ko: '영수증 필요 없어요.', en: "I don't need a receipt." },

  // 식당
  { id: 'restaurant-1', categoryId: 'restaurant', ko: '두 명이요.', en: 'Table for two, please.' },
  { id: 'restaurant-2', categoryId: 'restaurant', ko: '메뉴판 좀 주시겠어요?', en: 'Could I see the menu, please?' },
  { id: 'restaurant-3', categoryId: 'restaurant', ko: '이거 매운가요?', en: 'Is this spicy?' },
  { id: 'restaurant-4', categoryId: 'restaurant', ko: '추천 메뉴가 뭐예요?', en: 'What do you recommend?' },
  { id: 'restaurant-5', categoryId: 'restaurant', ko: '이걸로 주문할게요.', en: "I'll have this, please." },
  { id: 'restaurant-6', categoryId: 'restaurant', ko: '물 좀 더 주시겠어요?', en: 'Could I get more water, please?' },
  { id: 'restaurant-7', categoryId: 'restaurant', ko: '이거 빼주세요.', en: 'Can you leave this out, please?' },
  { id: 'restaurant-8', categoryId: 'restaurant', ko: '계산서 주세요.', en: 'Check, please.' },
  { id: 'restaurant-9', categoryId: 'restaurant', ko: '남은 거 포장해 주세요.', en: 'Can I get a box for the leftovers?' },
  { id: 'restaurant-10', categoryId: 'restaurant', ko: '정말 맛있었어요.', en: 'It was really delicious.' },

  // 마트 쇼핑
  { id: 'shopping-1', categoryId: 'shopping', ko: '이거 얼마예요?', en: 'How much is this?' },
  { id: 'shopping-2', categoryId: 'shopping', ko: '다른 색상 있나요?', en: 'Do you have other colors?' },
  { id: 'shopping-3', categoryId: 'shopping', ko: '사이즈 좀 더 큰 거 있어요?', en: 'Do you have a bigger size?' },
  { id: 'shopping-4', categoryId: 'shopping', ko: '이거 입어봐도 돼요?', en: 'Can I try this on?' },
  { id: 'shopping-5', categoryId: 'shopping', ko: '할인 중인가요?', en: 'Is this on sale?' },
  { id: 'shopping-6', categoryId: 'shopping', ko: '영수증 주세요.', en: 'Can I have the receipt?' },
  { id: 'shopping-7', categoryId: 'shopping', ko: '환불하고 싶어요.', en: "I'd like a refund." },
  { id: 'shopping-8', categoryId: 'shopping', ko: '봉투 하나 주세요.', en: 'Can I get a bag?' },
  { id: 'shopping-9', categoryId: 'shopping', ko: '카드 결제 되나요?', en: 'Do you accept cards?' },
  { id: 'shopping-10', categoryId: 'shopping', ko: '그냥 구경하는 중이에요.', en: "I'm just looking, thanks." },

  // 병원 약국
  { id: 'hospital-1', categoryId: 'hospital', ko: '예약하고 싶어요.', en: "I'd like to make an appointment." },
  { id: 'hospital-2', categoryId: 'hospital', ko: '목이 아파요.', en: 'My throat hurts.' },
  { id: 'hospital-3', categoryId: 'hospital', ko: '열이 나요.', en: 'I have a fever.' },
  { id: 'hospital-4', categoryId: 'hospital', ko: '어제부터 아팠어요.', en: "I've been sick since yesterday." },
  { id: 'hospital-5', categoryId: 'hospital', ko: '약 처방받을 수 있나요?', en: 'Can I get a prescription?' },
  { id: 'hospital-6', categoryId: 'hospital', ko: '이 약은 하루에 몇 번 먹어요?', en: 'How many times a day should I take this?' },
  { id: 'hospital-7', categoryId: 'hospital', ko: '알레르기가 있어요.', en: 'I have an allergy.' },
  { id: 'hospital-8', categoryId: 'hospital', ko: '보험이 되나요?', en: 'Is this covered by insurance?' },
  { id: 'hospital-9', categoryId: 'hospital', ko: '진통제 있어요?', en: 'Do you have painkillers?' },
  { id: 'hospital-10', categoryId: 'hospital', ko: '좀 나아졌어요.', en: 'I feel a bit better.' },

  // 공항 여행
  { id: 'airport-1', categoryId: 'airport', ko: '창가 자리로 주세요.', en: "I'd like a window seat, please." },
  { id: 'airport-2', categoryId: 'airport', ko: '가방을 부치고 싶어요.', en: "I'd like to check this bag." },
  { id: 'airport-3', categoryId: 'airport', ko: '탑승구가 어디예요?', en: "Where's the gate?" },
  { id: 'airport-4', categoryId: 'airport', ko: '비행기가 연착됐나요?', en: 'Is the flight delayed?' },
  { id: 'airport-5', categoryId: 'airport', ko: '이거 기내에 들고 탈 수 있나요?', en: 'Can I carry this on board?' },
  { id: 'airport-6', categoryId: 'airport', ko: '여권 여기 있어요.', en: "Here's my passport." },
  { id: 'airport-7', categoryId: 'airport', ko: '관광하러 왔어요.', en: "I'm here for sightseeing." },
  { id: 'airport-8', categoryId: 'airport', ko: '일주일 정도 머물 거예요.', en: "I'll be staying for about a week." },
  { id: 'airport-9', categoryId: 'airport', ko: '환전할 수 있는 곳이 어디예요?', en: 'Where can I exchange money?' },
  { id: 'airport-10', categoryId: 'airport', ko: '짐을 찾을 수가 없어요.', en: "I can't find my luggage." },

  // 대중교통
  { id: 'transit-1', categoryId: 'transit', ko: '이 버스가 시내로 가나요?', en: 'Does this bus go downtown?' },
  { id: 'transit-2', categoryId: 'transit', ko: '여기서 내려야 하나요?', en: 'Do I need to get off here?' },
  { id: 'transit-3', categoryId: 'transit', ko: '다음 역은 어디예요?', en: "What's the next stop?" },
  { id: 'transit-4', categoryId: 'transit', ko: '표는 어디서 사요?', en: 'Where do I buy a ticket?' },
  { id: 'transit-5', categoryId: 'transit', ko: '이 자리 비어 있어요?', en: 'Is this seat taken?' },
  { id: 'transit-6', categoryId: 'transit', ko: '공항까지 얼마나 걸려요?', en: 'How long does it take to the airport?' },
  { id: 'transit-7', categoryId: 'transit', ko: '이 노선이 맞아요?', en: 'Is this the right line?' },
  { id: 'transit-8', categoryId: 'transit', ko: '택시 좀 불러 주시겠어요?', en: 'Could you call me a taxi?' },
  { id: 'transit-9', categoryId: 'transit', ko: '여기서 세워 주세요.', en: 'Please stop here.' },
  { id: 'transit-10', categoryId: 'transit', ko: '요금이 얼마예요?', en: 'How much is the fare?' },

  // 전화 통화
  { id: 'phone-1', categoryId: 'phone', ko: '여보세요, 누구세요?', en: 'Hello, who is calling?' },
  { id: 'phone-2', categoryId: 'phone', ko: '잠시만요, 바꿔 드릴게요.', en: "Hold on, I'll put them on." },
  { id: 'phone-3', categoryId: 'phone', ko: '지금 통화 괜찮으세요?', en: 'Is now a good time to talk?' },
  { id: 'phone-4', categoryId: 'phone', ko: '다시 한번 말씀해 주시겠어요?', en: 'Could you say that again?' },
  { id: 'phone-5', categoryId: 'phone', ko: '잘 안 들려요.', en: "I can't hear you well." },
  { id: 'phone-6', categoryId: 'phone', ko: '나중에 다시 전화할게요.', en: "I'll call you back later." },
  { id: 'phone-7', categoryId: 'phone', ko: '메시지 남겨 드릴까요?', en: 'Would you like to leave a message?' },
  { id: 'phone-8', categoryId: 'phone', ko: '전화 잘못 거셨어요.', en: 'You have the wrong number.' },
  { id: 'phone-9', categoryId: 'phone', ko: '문자로 보내 주세요.', en: 'Please text me.' },
  { id: 'phone-10', categoryId: 'phone', ko: '끊지 말고 기다려 주세요.', en: 'Please stay on the line.' },

  // 길 찾기
  { id: 'direction-1', categoryId: 'direction', ko: '여기가 어디예요?', en: 'Where am I?' },
  { id: 'direction-2', categoryId: 'direction', ko: '가장 가까운 지하철역이 어디예요?', en: "Where's the nearest subway station?" },
  { id: 'direction-3', categoryId: 'direction', ko: '걸어서 갈 수 있어요?', en: 'Can I walk there?' },
  { id: 'direction-4', categoryId: 'direction', ko: '얼마나 멀어요?', en: 'How far is it?' },
  { id: 'direction-5', categoryId: 'direction', ko: '이 길이 맞아요?', en: 'Is this the right way?' },
  { id: 'direction-6', categoryId: 'direction', ko: '왼쪽으로 도세요.', en: 'Turn left.' },
  { id: 'direction-7', categoryId: 'direction', ko: '쭉 직진하세요.', en: 'Go straight ahead.' },
  { id: 'direction-8', categoryId: 'direction', ko: '길을 잃었어요.', en: "I'm lost." },
  { id: 'direction-9', categoryId: 'direction', ko: '지도로 좀 보여주시겠어요?', en: 'Could you show me on the map?' },
  { id: 'direction-10', categoryId: 'direction', ko: '걸어서 몇 분 걸려요?', en: 'How many minutes on foot?' },

  // 인사 스몰톡
  { id: 'greeting-1', categoryId: 'greeting', ko: '처음 뵙겠습니다.', en: 'Nice to meet you.' },
  { id: 'greeting-2', categoryId: 'greeting', ko: '요즘 어떻게 지내세요?', en: 'How have you been?' },
  { id: 'greeting-3', categoryId: 'greeting', ko: '오랜만이에요!', en: 'Long time no see!' },
  { id: 'greeting-4', categoryId: 'greeting', ko: '날씨가 정말 좋네요.', en: 'The weather is really nice.' },
  { id: 'greeting-5', categoryId: 'greeting', ko: '주말 잘 보내셨어요?', en: 'Did you have a good weekend?' },
  { id: 'greeting-6', categoryId: 'greeting', ko: '이만 가볼게요.', en: 'I should get going.' },
  { id: 'greeting-7', categoryId: 'greeting', ko: '연락하고 지내요.', en: "Let's keep in touch." },
  { id: 'greeting-8', categoryId: 'greeting', ko: '여기는 처음이에요.', en: 'This is my first time here.' },
  { id: 'greeting-9', categoryId: 'greeting', ko: '그거 재밌었겠네요.', en: 'That sounds fun.' },
  { id: 'greeting-10', categoryId: 'greeting', ko: '다음에 또 봐요.', en: 'See you next time.' },

  // 온라인 쇼핑 배달
  { id: 'delivery-1', categoryId: 'delivery', ko: '배송이 얼마나 걸려요?', en: 'How long does shipping take?' },
  { id: 'delivery-2', categoryId: 'delivery', ko: '주문을 취소하고 싶어요.', en: "I'd like to cancel my order." },
  { id: 'delivery-3', categoryId: 'delivery', ko: '반품하고 싶어요.', en: "I'd like to return this." },
  { id: 'delivery-4', categoryId: 'delivery', ko: '사이즈가 안 맞아요.', en: "The size doesn't fit." },
  { id: 'delivery-5', categoryId: 'delivery', ko: '다른 주소로 배송 가능해요?', en: 'Can you deliver to a different address?' },
  { id: 'delivery-6', categoryId: 'delivery', ko: '배달이 늦어지고 있어요.', en: 'My delivery is running late.' },
  { id: 'delivery-7', categoryId: 'delivery', ko: '문 앞에 놓아 주세요.', en: 'Please leave it at the door.' },
  { id: 'delivery-8', categoryId: 'delivery', ko: '결제가 안 돼요.', en: "The payment isn't going through." },
  { id: 'delivery-9', categoryId: 'delivery', ko: '할인 코드 있어요.', en: 'I have a discount code.' },
  { id: 'delivery-10', categoryId: 'delivery', ko: '주문 확인 이메일을 못 받았어요.', en: "I didn't get an order confirmation email." },
];
