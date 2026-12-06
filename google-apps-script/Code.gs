/**
 * KCP Holdings 문의하기 폼 → Google 시트 저장용 Apps Script
 *
 * 열 순서: 접수일시 | 이름/회사명 | 이메일 | 문의내용 | 문의유형 | 소속유형 | 프로젝트단계 | 연락처
 * 기존 4개 열(A~D)은 그대로 두고 새 항목을 오른쪽(E~H)에 추가했으므로,
 * 이미 쌓인 문의 데이터와 열이 어긋나지 않습니다.
 *
 * 적용 방법 (코드를 수정한 뒤에는 반드시 새 버전으로 다시 배포해야 반영됩니다):
 * 1. 구글 시트에서 [확장 프로그램] > [Apps Script] 를 연다.
 * 2. 기존 Code.gs 내용을 이 파일 내용으로 교체하고 저장한다.
 * 3. [배포] > [배포 관리] > 연필 아이콘 > 버전을 "새 버전"으로 선택 > [배포].
 *    (웹 앱 URL은 그대로 유지되므로 ContactForm.tsx 의 URL은 바꾸지 않아도 됩니다.)
 */

const HEADERS = ["접수일시", "이름/회사명", "이메일", "문의내용", "문의유형", "소속유형", "프로젝트단계", "연락처"];

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // 헤더 행이 없거나 새 열 제목이 비어 있으면 채운다 (기존 데이터는 건드리지 않음)
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
    } else {
      const current = sheet.getRange(1, 1, 1, HEADERS.length).getValues()[0];
      HEADERS.forEach(function (h, i) {
        if (!current[i]) sheet.getRange(1, i + 1).setValue(h);
      });
    }

    const data = JSON.parse(e.postData.contents);

    sheet.appendRow([
      new Date(),
      data.name || "",
      data.email || "",
      data.message || "",
      data.inquiryType || "",
      data.orgType || "",
      data.projectStage || "",
      data.phone || "",
    ]);

    // (선택) 새 문의가 올 때 이메일 알림을 받으려면 아래 주석을 풀고 NOTIFY_EMAIL을 바꾸세요.
    //
    // const NOTIFY_EMAIL = "your-email@example.com";
    // MailApp.sendEmail(
    //   NOTIFY_EMAIL,
    //   "[KCP Holdings] 새 문의: " + (data.inquiryType || "유형 미선택"),
    //   "이름/회사명: " + data.name + "\n이메일: " + data.email + "\n연락처: " + (data.phone || "-") +
    //     "\n소속유형: " + (data.orgType || "-") + "\n프로젝트단계: " + (data.projectStage || "-") +
    //     "\n\n문의내용:\n" + data.message
    // );

    return ContentService.createTextOutput(JSON.stringify({ result: "success" })).setMimeType(
      ContentService.MimeType.JSON
    );
  } catch (error) {
    return ContentService.createTextOutput(
      JSON.stringify({ result: "error", message: error.toString() })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}
