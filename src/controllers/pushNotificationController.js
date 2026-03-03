// 1. Chuyển require thành import
import ONE_SIGNAL_CONFIG from '../config/pushNotificatiohConfig.js';
import * as pushNotificatiohService from '../services/pushNotificationService.js';
import axios from 'axios';

// 2. Chuyển exports.name thành export const name
export const sendNotification = (req, res, next) => {
    var message = {
        app_id: ONE_SIGNAL_CONFIG.APP_ID,
        // contents: { "en": "Test push notification" },
        included_segments: ["All"],

// QUAN TRỌNG: Phải có headings thì banner mới trượt xuống
        headings: { "en": "Lời nhắc công việc" },
        contents: { "en": "Bạn có nhiệm vụ mới cần hoàn thành ngay!" },
        // 2. Dán cái ID bạn vừa tạo ở bước trước vào đây
        android_channel_id: "1c6b5893-4d41-4df4-8aa6-ead8f2bff754", 

        // 3. Ép độ ưu tiên cao nhất để nó trượt xuống ngay lập tức
// --- THÊM CÁC DÒNG DƯỚI ĐÂY ---
        priority: 10,               // Độ ưu tiên cao nhất (High Priority)
        android_visibility: 1,      // Hiện trên màn hình khóa (1 là Public)
        android_accent_color: "FF0000", // Màu sắc icon (tùy chọn)
//------------------------
        content_available: true,
        small_icon: "ic_stat_onesignal_default",
        data: {
            PushTitle: "CUSTOM Notification",
        }
    };

    pushNotificatiohService.sendPushNotification(message, function (err, result) {
        if (err) { // Sửa lỗi: dùng err thay vì error
            return next(err);
        }
        return res.status(200).json({
            status: 200,
            message: "Push notification sent successfully",
            data: result
        });
    });
}

export const sendNotificationToDevice = (req, res, next) => {
    var message = {
        app_id: ONE_SIGNAL_CONFIG.APP_ID,
        // Thêm headinquan trọng nói 1 lần
        headings: { "en": "🚀 Thông báo Khẩn Cấp!" },
        contents: { "en": "Bạn có nhiệm vụ đưa con đi đẻ vào lúc 3h!" },
        android_channel_id: "1c6b5893-4d41-4df4-8aa6-ead8f2bff754",
        priority: 10,
        android_visibility: 1,
        // 2. Màu sắc thương hiệu (Ví dụ màu Cam đỏ rực rỡ)
        android_accent_color: "00A6AD",
        // Gọi ảnh từ thư mục uploads của Node.js
        // large_icon: `${SERVER_URL}/avatar_task.png`, // Ảnh đại diện nhỏ bên phải
        // big_picture: `${SERVER_URL}/my_banner.png`,  // Ảnh lớn hiện ra khi kéo xuống
        // contents: { en: "Test push notification" },
        // included_segments: ["include_player_ids"],
        include_player_ids: req.body.devices,
        content_available: true,
        small_icon: "ic_stat_onesignal_default",
    // 4. Các nút bấm tương tác nhanh
        buttons: [
            { "id": "complete", "text": "✅ Hoàn thành", "icon": "ic_menu_send" },
            { "id": "remind", "text": "⏰ Nhắc lại sau", "icon": "ic_menu_agenda" }
        ],

        data: {
            PushTitle: "CUSTOM Notification",
        }
    };

    pushNotificatiohService.sendPushNotification(message, function (err, result) {
        if (err) { // Sửa lỗi: dùng err thay vì error
            return next(err);
        }
        return res.status(200).json({
            status: 200,
            message: "Push notification sent successfully",
            data: result
        });
    });
}


export const sendAlarmNotification = async (req, res, next) => {
  try {
    // Lấy thông tin từ request body (ví dụ: playerId của người dùng cần báo thức)
    const { playerId, title, message } = req.body;

    if (!playerId) {
      return res.status(400).json({ message: "Thiếu Player ID của thiết bị!" });
    }

    const headers = {
      "Content-Type": "application/json; charset=utf-8",
      "Authorization": `Basic ${ONE_SIGNAL_CONFIG.API_KEY}` // Dùng biến môi trường cho bảo mật
    };

    const data = {
      app_id: ONE_SIGNAL_CONFIG.APP_ID,
      include_player_ids: [playerId],
      
// Sửa headings: thêm "en"
  headings: { 
    "en": title || "WORK ALARM", 
    "vi": title || "BÁO THỨC CÔNG VIỆC" 
  },

  // Sửa contents: thêm "en" - ĐÂY LÀ DÒNG GÂY LỖI
  contents: { 
    "en": message || "Time to process your task!", 
    "vi": message || "Đã đến giờ xử lý task rồi!" 
  },

      // Cấu hình sống còn để Flutter mở màn hình báo thức
      android_channel_id: "217dc891-b381-4934-843d-7f133ccd2ca2", // Phải khớp với bên Flutter
      priority: 10, // Độ ưu tiên cao nhất
      
      // Dữ liệu đính kèm để Flutter xử lý logic
      data: {
        "type": "ALARM_EVENT",
   "title": "BÁO THỨC!",
    "body": "Đã đến giờ làm việc",
// Gửi thêm tín hiệu báo thức rõ ràng
        "action": "TRIGGER_ALARM",
        "is_alarm": "true"
      },
// THÊM CÁC DÒNG NÀY:
  android_visibility: 1, // 1 là Public (hiện cả trên màn hình khóa)
  content_available: true, // Đánh thức App dậy dù đang ngủn
  // Dùng đúng loại báo thức để hệ thống không tự ý ẩn đi
  // THÊM DÒNG NÀY ĐỂ THÔNG BÁO KHÔNG THỂ BỊ XÓA BẰNG CÁCH GẠT TAY
  ongoing: true,
  android_group: "ALARM_GROUP",
  android_group_message: "Bạn có báo thức mới",
      // Các nút bấm nhanh trên thông báo
      buttons: [
        { id: "stop_alarm", text: "Dừng lại", icon: "" },
      ]
    };

    const response = await axios.post("https://onesignal.com/api/v1/notifications", data, { headers });

    // Trả về kết quả cho phía gọi API
    return res.status(200).json({
      success: true,
      onesignal_response: response.data
    });

  } catch (error) {
    console.error("Lỗi gửi báo thức:", error.response ? error.response.data : error.message);
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
};