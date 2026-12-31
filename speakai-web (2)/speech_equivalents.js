// Danh sách từ đồng âm & quy tắc số/giờ/giá tiền tương đương (CHỈ áp dụng khi NÓI, không áp dụng khi GÕ).
// Bạn có thể mở tệp này và bổ sung thêm các nhóm từ đồng âm thật sự (phát âm giống hệt nhau).
// LƯU Ý: Không gộp các cặp phát âm khác nhau như ship/sheep, live/leave, bit/beat.

window.SPEAKAI_SPEECH_EQUIVALENTS = {
  // Mỗi mảng con là một nhóm từ đồng âm chuẩn (phát âm giống hệt nhau trong tiếng Anh giao tiếp)
  homophoneGroups: [
    ["two", "to", "too"],
    ["four", "for"],
    ["there", "their", "they're", "theyre"],
    ["right", "write"],
    ["by", "buy", "bye"],
    ["see", "sea"],
    ["hear", "here"],
    ["know", "no"],
    ["one", "won"],
    ["new", "knew"],
    ["hour", "our"],
    ["wait", "weight"],
    ["wear", "where"],
    ["meet", "meat"],
    ["week", "weak"],
    ["son", "sun"],
    ["peace", "piece"],
    ["weather", "whether"]
  ],

  // Ký hiệu tiền tệ khi đọc giá tiền
  currencySymbols: {
    "$": "dollars",
    "€": "euros",
    "£": "pounds",
    "₫": "dong"
  }
};
