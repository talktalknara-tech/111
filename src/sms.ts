// 홈페이지의 모든 문자 상담 링크(sms:)가 함께 쓰는 기본 문구.
// 한 줄 양식형이라 iOS·Android 문자 앱 어디서나 깨지지 않고,
// 손님이 지역(동)과 증상만 채워 바로 보낼 수 있다.
export const SMS_PHONE_NUMBER = '010-6333-9873';

export const SMS_BODY = '[관통사들 문의] 지역(동):  / 증상(막힘·수전·해빙 등): ';

// 공백·한글·대괄호를 표준 방식으로 인코딩해 ?body= 값이 잘리지 않게 한다.
export const SMS_HREF = `sms:${SMS_PHONE_NUMBER}?body=${encodeURIComponent(SMS_BODY)}`;
