// Các câu giao tiếp được đánh sao sẵn, xếp theo thứ tự nên học.
// Muốn đổi danh sách mặc định thì thêm/bớt ID ở đây (hoặc bấm ⭐ ngay trên web).
window.SPEAKAI_CORE_STARS = [
  // Chào hỏi, làm quen
  "SA-31A0ED93", // Hi! / Hello!
  "SA-BE4C34BF", // How are you?
  "SA-63DCEA98", // How's it going?
  "SA-1DDB4C04", // What is your name?
  "SA-2F945229", // Where are you from?
  "SA-661D5856", // Nice to meet you.
  "SA-FA175AA4", // Long time no see!
  "SA-5CC38476", // How have you been?
  "SA-F42FAD76", // My name is Anh.
  "SA-64636546", // I'm from Vietnam.
  "SA-19643BC2", // I'm twenty years old.
  "SA-581BF5DF", // See you again!
  // Cảm ơn, xin lỗi
  "SA-A6F59E1A", // Thank you.
  "SA-937428E3", // I appreciate it.
  "SA-D9B3C9F1", // Thanks for your help.
  "SA-AFB6F2BC", // I'm sorry.
  "SA-91C6A04C", // Excuse me.
  "SA-FD013CA9", // Sorry for the inconvenience.
  "SA-F51DB7F8", // You're welcome.
  "SA-A8E8F062", // No worries!
  "SA-2D834EB3", // Don't worry about it.
  "SA-D9913FA5", // My pleasure.
  // Khi chưa nghe, chưa hiểu
  "SA-478F80EA", // Could you repeat that, please?
  "SA-C634894F", // Could you speak more slowly?
  "SA-E7BEB51A", // Sorry, I didn't catch that.
  "SA-7CF5CB90", // What do you mean?
  "SA-E340FAFD", // What does this word mean?
  "SA-EC28AE8E", // How do you spell that?
  "SA-E057AD3C", // Sorry, my English is not very good.
  "SA-E5B1C53C", // Do you speak English?
  "SA-CED81B3F", // Please write it down for me.
  "SA-B9BD585B", // I understand.
  // Nhờ và hỏi xin
  "SA-CD7CF428", // Can you help me, please?
  "SA-34833F66", // Could you do me a favor?
  "SA-3987453E", // May I ask you a question?
  "SA-16E4545E", // Do you mind if I use your phone?
  "SA-95CB78EE", // Could you help me out for a second?
  "SA-86E5E9FA", // Could you write it down for me?
  "SA-31475DA2", // Could you fix this for me?
  "SA-CDD113E8", // Would you like some help?
  "SA-13B0BB31", // Let me help you.
  // Ý kiến, trò chuyện
  "SA-B9966FA5", // I agree with you.
  "SA-DF7EE3A6", // That's a good point.
  "SA-029CEDBD", // I'm not sure I agree.
  "SA-7B51D7F6", // That makes sense.
  "SA-844B502E", // That's a good idea.
  "SA-8F712348", // I'll think about it.
  "SA-E9D35016", // It's not a big deal.
  "SA-94668904", // I forgive you.
  "SA-59600341", // Let's try something new.
  // Chào tạm biệt
  "SA-1019C6B3", // Goodbye!
  "SA-79F747AA", // See you later.
  "SA-D22E77F0", // Take care!
  "SA-7587CF72", // Have a nice day!
  "SA-EDE5EDF4", // It was nice talking to you.
  // Hỏi đường, đi lại
  "SA-D48843E8", // Excuse me, how do I get to the station?
  "SA-0296AECD", // Is it far from here?
  "SA-7BC4E382", // Go straight ahead.
  "SA-C3BFAA77", // Turn left at the corner.
  "SA-33FD930A", // Turn right at the traffic lights.
  "SA-02527BCF", // It's on your left.
  "SA-2C278577", // It's on your right.
  "SA-E85806B1", // Where is the nearest restroom?
  "SA-DB377790", // Is there an ATM nearby?
  "SA-61A68ACF", // Can I pay by card?
  "SA-ADE85B2C", // Could you call a taxi for me?
  "SA-EA393CDB1", // Where is the nearest bus stop?
  "SA-5FBE9AC9", // How long does it take to get there?
  "SA-02374B5E", // Which stop should I get off at?
  "SA-C7E4EAFE", // How do I get to this address?
  // Ăn uống
  "SA-D30E4B0B", // I'd like to book a table for two, please.
  "SA-25D7490A", // Could I see the menu, please?
  "SA-C76E8311", // What do you recommend?
  "SA-B47C4034", // Can I have a glass of water, please?
  "SA-A7AD616E", // I'd like this without onions.
  "SA-31A25149", // Could we have the bill, please?
  "SA-D0A38B64", // Can I pay by credit card?
  "SA-0C1B1D62", // Do you accept cash?
  "SA-DA0C80EB", // Everything was delicious. Thank you!
  "SA-318DCB4C", // I'm allergic to seafood.
  "SA-D8C81967", // Do you have vegetarian options?
  // Mua sắm
  "SA-C67A7BBA", // How much is this?
  "SA-EDB33C95", // Do you have this in another color?
  "SA-86729306", // Do you have a larger size?
  "SA-D26E5E3D", // Can I try this on?
  "SA-8396383A", // Is there any discount?
  "SA-C85C43F2", // Can you give me a better price?
  "SA-82524B19", // I'll take this one.
  "SA-F96AAF7F", // I'm just looking, thanks.
  "SA-BF0F08AD", // I'll take it.
  "SA-C8887296", // This is too expensive for me.
  // Khách sạn, sân bay
  "SA-9CF92770", // I'd like to book a room for two nights.
  "SA-296A8731", // I'd like to check in, please.
  "SA-0A43D534", // What time is check-out?
  "SA-1EF04304", // Could I have the Wi-Fi password?
  "SA-FDE1B891", // The air conditioner isn't working.
  "SA-680BB348", // I'd like to check out, please.
  "SA-E54D6EC5", // I'd like to check in/check out.
  "SA-363F0EE5", // I lost my luggage.
  "SA-A05CD2F4", // What time does boarding start?
  "SA-A3120284", // Excuse me, where is gate 15?
  // Sức khỏe, khẩn cấp
  "SA-272C53ED", // I need a doctor.
  "SA-E0111089", // I don't feel well.
  "SA-F5082E8F", // I have a headache.
  "SA-EAA516BC", // I've had a fever since yesterday.
  "SA-8B48D107", // My stomach hurts.
  "SA-D5EAFCD5", // I'm allergic to penicillin.
  "SA-388E76CC", // Is there a pharmacy nearby?
  "SA-6FCED860", // What is the emergency number here?
  "SA-F78EC4E7", // My phone was stolen/lost.
  "SA-460E5D35", // My wallet/passport is missing.
  // Công việc
  "SA-32C64BA8", // What do you think about this idea?
  "SA-253B1076", // Let me check and get back to you shortly.
  "SA-A3DC39C4", // Could you help me with this task?
  "SA-EC9DA2F1", // I'll get back to you as soon as possible.
  "SA-E360C381", // Just following up on my previous email.
  "SA-472FFE7B", // I need more information about that.
  "SA-C0F1A8E7", // Sorry for the delay.
  "SA-81E88AB0", // Is there anything I can help you with?
  "SA-E9230EEC", // I want to make sure we're on the same page.
  // Hẹn và rủ
  "SA-0B2555D3", // Shall we go for a coffee?
  "SA-C8BAF7FB", // Why don't we watch a movie?
  "SA-70C4654C", // How about meeting at 3 PM?
  "SA-4450D75A", // Do you have time to talk?
  "SA-0EBE9E9C", // Do you want to come along?
  "SA-25719C8D", // Please let me know if you can make it.
  "SA-6422232A", // When are you available for a meeting?
  "SA-F5B6C4CE", // Can we reschedule the meeting?
  // Khen, chúc mừng
  "SA-E18DACF1", // Good job!
  "SA-D95D23AF", // I appreciate your effort.
  "SA-AC0A7F08", // Happy Birthday!
  "SA-010D916D", // Congratulations!
  "SA-A64BF050", // Get well soon!
  "SA-6139A53B", // Have a safe journey!
];
