// 1. Chuyển require thành import (console là global nên không cần import, nhưng nếu muốn dùng vẫn dùng import)
import https from 'https'; 
import ONE_SIGNAL_CONFIG from '../config/pushNotificatiohConfig.js'; 

// 2. Giữ nguyên export async function (đây là Named Export)
export async function sendPushNotification(data, callback) {
    const headers = {
        "Content-Type": "application/json; charset=utf-8",
        "Authorization": `Basic ${ONE_SIGNAL_CONFIG.API_KEY}`
    };

    const options = {
        host: "onesignal.com",
        port: 443,
        path: "/api/v1/notifications",
        method: "POST",
        headers: headers,
    };

    // 3. Thực hiện request
    // const req = https.request(options, function (res) {
        
    //     res.on("data", function (dataChunk) {
    //         const responseData = JSON.parse(dataChunk);
    //         console.log("OneSignal Response:", responseData);
    //         return callback(null, responseData);
    //     });
    // });
    // Cách mới ko lỗi hiện đại
    const req = https.request(options, (res) => {
    let responseBody = ""; // 1. Tạo biến để hứng tất cả các mẩu dữ liệu

    // Sự kiện "data" có thể chạy nhiều lần cho một yêu cầu
    res.on("data", (chunk) => {
        responseBody += chunk; // 2. Cộng dồn dữ liệu lại thành chuỗi lớn
    });

    // 3. Sự kiện "end" chỉ chạy KHI ĐÃ NHẬN HẾT dữ liệu
    res.on("end", () => {
        try {
            // Chỉ thực hiện parse JSON khi chuỗi đã đầy đủ
            const responseData = JSON.parse(responseBody);
            console.log("OneSignal Response:", responseData);
            return callback(null, responseData);
        } catch (err) {
            // Nếu OneSignal trả về lỗi không phải định dạng JSON (ví dụ lỗi HTML)
            console.error("Không thể parse dữ liệu từ OneSignal:", err);
            return callback(new Error("Dữ liệu phản hồi không hợp lệ"));
        }
    });
});

// Giữ nguyên phần xử lý lỗi kết nối
req.on("error", (e) => {
    return callback({ error: e });
});

    req.on("error", function (e) {
        console.error("OneSignal Error:", e);
        return callback({
            error: e
        });
    });

    req.write(JSON.stringify(data));
    req.end();
}