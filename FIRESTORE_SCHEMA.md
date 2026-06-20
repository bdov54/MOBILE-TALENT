# Firebase Firestore Schema Design

**Project:** AI Travel Planner MVP  
**Database:** Firebase Cloud Firestore  
**Purpose:** Lưu trữ dữ liệu điểm đến, dịch vụ du lịch, booking giả lập và sở thích người dùng cho ứng dụng Android hỗ trợ lập kế hoạch du lịch cá nhân hóa sử dụng Gemini Multimodal AI.

> Ghi chú: Dữ liệu trong project hiện tại là sample/semi-synthetic data dùng cho demo học thuật. Giá, tên dịch vụ, hình ảnh và trạng thái còn chỗ không đại diện cho dữ liệu thương mại real-time.

## 1. Tổng quan thiết kế

Ứng dụng sử dụng Cloud Firestore theo mô hình NoSQL gồm các root-level collections:

```text
destinations
services
bookings
user_preferences
```

Firestore không áp dụng foreign key constraint như relational database. Vì vậy, quan hệ giữa các collections được quản lý bằng các ID string như `destinationId`, `serviceId`, `userId` và `bookingId`.

## 2. Collection Summary

| Collection | Mục đích | Số document mẫu |
|---|---|---:|
| `destinations` | Lưu thông tin điểm đến du lịch | 12 |
| `services` | Lưu dịch vụ theo điểm đến: hotel, tour, restaurant | 48 |
| `user_preferences` | Lưu sở thích du lịch của người dùng | 5 |
| `bookings` | Lưu booking giả lập của người dùng | 8 |

## 3. Relationship Overview

### 3.1. Quan hệ logic

```text
destinations.destinationId = services.destinationId
destinations.destinationId = bookings.destinationId
services.serviceId = bookings.serviceId
user_preferences.userId = bookings.userId
```

### 3.2. Relationship Diagram

```mermaid
erDiagram
    DESTINATIONS ||--o{ SERVICES : has
    DESTINATIONS ||--o{ BOOKINGS : booked_for
    SERVICES ||--o{ BOOKINGS : booked_service
    USER_PREFERENCES ||--o{ BOOKINGS : makes

    DESTINATIONS {
        string destinationId
        string name
        string city
        string province
        string description
        string imageUrl
        array tags
        array geminiKeywords
    }

    SERVICES {
        string serviceId
        string destinationId
        string type
        string name
        number price
        string currency
        number capacity
        boolean available
        string description
        string imageUrl
    }

    BOOKINGS {
        string bookingId
        string userId
        string serviceId
        string destinationId
        string status
        timestamp bookingDate
        string travelDate
        number guestCount
        number totalPrice
        timestamp createdAt
    }

    USER_PREFERENCES {
        string userId
        array preferredCities
        string travelStyle
        string budgetRange
        number groupSize
        array pastItineraries
    }
```

## 4. Collection: `destinations`

### 4.1. Purpose

Collection `destinations` lưu thông tin các điểm đến du lịch. Đây là dữ liệu nền để Gemini và ứng dụng Android sử dụng khi tạo itinerary hoặc gợi ý điểm đến dựa trên text/image input.

### 4.2. Path

```text
/destinations/{destinationId}
```

Ví dụ:

```text
/destinations/dest_da_lat_001
```

### 4.3. Field Schema

| Field | Type | Required | Example | Mô tả |
|---|---|---:|---|---|
| `destinationId` | string | Yes | `dest_da_lat_001` | ID logic của điểm đến, nên trùng với document ID |
| `name` | string | Yes | `Đà Lạt` | Tên điểm đến |
| `city` | string | Yes | `Đà Lạt` | Thành phố |
| `province` | string | Yes | `Lâm Đồng` | Tỉnh/thành |
| `description` | string | Yes | `Đà Lạt là điểm đến nổi bật...` | Mô tả ngắn về điểm đến |
| `imageUrl` | string | Yes | `https://picsum.photos/...` | URL ảnh minh họa public |
| `tags` | array of string | Yes | `["nature", "relaxing"]` | Tags dùng cho filter và phân loại |
| `geminiKeywords` | array of string | Yes | `["rừng thông", "pine forest"]` | Keywords song ngữ để match với output từ Gemini |

### 4.4. Sample Document

```json
{
  "destinationId": "dest_da_lat_001",
  "name": "Đà Lạt",
  "city": "Đà Lạt",
  "province": "Lâm Đồng",
  "description": "Đà Lạt là điểm đến nổi bật với khí hậu mát mẻ, rừng thông, hồ nước, vườn hoa và không gian nghỉ dưỡng phù hợp cho cặp đôi, nhóm bạn hoặc du khách muốn thư giãn.",
  "imageUrl": "https://picsum.photos/seed/da-lat/900/600",
  "tags": ["nature", "relaxing", "romantic", "cultural", "cool-weather"],
  "geminiKeywords": [
    "Đà Lạt",
    "Da Lat",
    "rừng thông",
    "pine forest",
    "khí hậu mát",
    "cool weather",
    "hồ",
    "lake",
    "vườn hoa",
    "flower garden",
    "núi",
    "mountain",
    "romantic",
    "relaxing"
  ]
}
```

### 4.5. Query Use Cases

| Use case | Query logic |
|---|---|
| Lấy tất cả điểm đến | `db.collection("destinations").get()` |
| Lấy một điểm đến theo ID | `db.collection("destinations").document(destinationId).get()` |
| Lọc điểm đến theo city | `whereEqualTo("city", "Đà Lạt")` |
| Match Gemini output với điểm đến | So khớp output keywords với `geminiKeywords` hoặc `tags` |

## 5. Collection: `services`

### 5.1. Purpose

Collection `services` lưu các dịch vụ liên quan đến từng điểm đến. Trong MVP, dịch vụ gồm 3 loại: khách sạn, tour và nhà hàng. Collection này phục vụ booking flow giả lập: chọn destination → xem service → tạo booking.

### 5.2. Path

```text
/services/{serviceId}
```

Ví dụ:

```text
/services/svc_hotel_da_lat_001
```

### 5.3. Field Schema

| Field | Type | Required | Example | Mô tả |
|---|---|---:|---|---|
| `serviceId` | string | Yes | `svc_hotel_da_lat_001` | ID logic của dịch vụ, nên trùng với document ID |
| `destinationId` | string | Yes | `dest_da_lat_001` | FK logic đến `destinations.destinationId` |
| `type` | string enum | Yes | `hotel` | Loại dịch vụ: `hotel`, `tour`, `restaurant` |
| `name` | string | Yes | `Đà Lạt Garden Hotel` | Tên dịch vụ |
| `price` | number | Yes | `850000` | Giá dịch vụ |
| `currency` | string | Yes | `VND` | Đơn vị tiền tệ, MVP dùng `VND` |
| `capacity` | number | Yes | `2` | Sức chứa/người |
| `available` | boolean | Yes | `true` | Trạng thái còn khả dụng |
| `description` | string | Yes | `Khách sạn phong cách vườn...` | Mô tả dịch vụ |
| `imageUrl` | string | Yes | `https://picsum.photos/...` | URL ảnh minh họa |

### 5.4. Enum Values

#### `type`

```text
hotel
tour
restaurant
```

### 5.5. Sample Document

```json
{
  "serviceId": "svc_hotel_da_lat_001",
  "destinationId": "dest_da_lat_001",
  "type": "hotel",
  "name": "Đà Lạt Garden Hotel",
  "price": 850000,
  "currency": "VND",
  "capacity": 2,
  "available": true,
  "description": "Khách sạn phong cách vườn gần trung tâm, phù hợp cho cặp đôi hoặc nhóm nhỏ muốn nghỉ dưỡng nhẹ nhàng.",
  "imageUrl": "https://picsum.photos/seed/svc-hotel-da-lat-1/900/600"
}
```

### 5.6. Query Use Cases

| Use case | Query logic |
|---|---|
| Lấy tất cả services của một destination | `whereEqualTo("destinationId", "dest_da_lat_001")` |
| Lấy hotel của một destination | `whereEqualTo("destinationId", id).whereEqualTo("type", "hotel")` |
| Lấy service còn available | `whereEqualTo("available", true)` |
| Lấy dịch vụ theo ngân sách | `whereLessThanOrEqualTo("price", budget)` |
| Lấy service cho booking detail | `document(serviceId).get()` |

## 6. Collection: `user_preferences`

### 6.1. Purpose

Collection `user_preferences` lưu sở thích du lịch của người dùng. Gemini có thể dùng collection này như context khi tạo lịch trình cá nhân hóa.

### 6.2. Path

```text
/user_preferences/{userId}
```

Ví dụ:

```text
/user_preferences/user01
```

### 6.3. Field Schema

| Field | Type | Required | Example | Mô tả |
|---|---|---:|---|---|
| `userId` | string | Yes | `user01` | ID người dùng, nên trùng với document ID |
| `preferredCities` | array of string | Yes | `["Đà Lạt", "Hội An"]` | Thành phố yêu thích |
| `travelStyle` | string enum | Yes | `relaxing` | Phong cách du lịch |
| `budgetRange` | string enum | Yes | `mid` | Mức ngân sách |
| `groupSize` | number | Yes | `2` | Số người thường đi |
| `pastItineraries` | array of map/object | Yes | Xem sample | Lịch sử itinerary để Gemini tham chiếu |

### 6.4. Enum Values

#### `travelStyle`

```text
adventure
relaxing
cultural
food
```

#### `budgetRange`

```text
budget
mid
luxury
```

### 6.5. Sample Document

```json
{
  "userId": "user01",
  "preferredCities": ["Đà Lạt", "Hội An", "Ninh Bình"],
  "travelStyle": "relaxing",
  "budgetRange": "mid",
  "groupSize": 2,
  "pastItineraries": [
    {
      "itineraryId": "iti_user01_001",
      "destinationId": "dest_da_lat_001",
      "destinationName": "Đà Lạt",
      "days": 3,
      "summary": "Lịch trình nghỉ dưỡng 3 ngày tại Đà Lạt với cà phê, hồ nước, vườn hoa và không gian yên tĩnh.",
      "createdAt": "2026-05-12"
    }
  ]
}
```

### 6.6. Query Use Cases

| Use case | Query logic |
|---|---|
| Lấy preference của user hiện tại | `document(userId).get()` |
| Cập nhật travelStyle | `update("travelStyle", "food")` |
| Thêm itinerary history | update field `pastItineraries` |
| Dùng làm Gemini context | Đọc `preferredCities`, `travelStyle`, `budgetRange`, `groupSize`, `pastItineraries` |

## 7. Collection: `bookings`

### 7.1. Purpose

Collection `bookings` lưu các booking giả lập của người dùng. Đây là phần mô phỏng e-commerce/booking flow trong ứng dụng: chọn dịch vụ → nhập ngày đi/số khách → tạo booking → trạng thái pending/confirmed.

### 7.2. Path

```text
/bookings/{bookingId}
```

Ví dụ:

```text
/bookings/book_user01_001
```

### 7.3. Field Schema

| Field | Type | Required | Example | Mô tả |
|---|---|---:|---|---|
| `bookingId` | string | Yes | `book_user01_001` | ID logic của booking, nên trùng với document ID |
| `userId` | string | Yes | `user01` | FK logic đến `user_preferences.userId` |
| `serviceId` | string | Yes | `svc_hotel_da_lat_001` | FK logic đến `services.serviceId` |
| `destinationId` | string | Yes | `dest_da_lat_001` | FK logic đến `destinations.destinationId` |
| `status` | string enum | Yes | `pending` | Trạng thái booking |
| `bookingDate` | timestamp | Yes | Firestore Timestamp | Ngày tạo hoặc xác nhận booking |
| `travelDate` | string | Yes | `2026-07-15` | Ngày đi, dạng `YYYY-MM-DD` |
| `guestCount` | number | Yes | `2` | Số khách |
| `totalPrice` | number | Yes | `1700000` | Tổng tiền |
| `createdAt` | timestamp | Yes | Firestore Timestamp | Thời điểm tạo record |

### 7.4. Enum Values

#### `status`

```text
pending
confirmed
```

### 7.5. Sample Document

```json
{
  "bookingId": "book_user01_001",
  "userId": "user01",
  "serviceId": "svc_hotel_da_lat_001",
  "destinationId": "dest_da_lat_001",
  "status": "pending",
  "bookingDate": "Firestore Timestamp",
  "travelDate": "2026-07-15",
  "guestCount": 2,
  "totalPrice": 1700000,
  "createdAt": "Firestore Timestamp"
}
```

### 7.6. Query Use Cases

| Use case | Query logic |
|---|---|
| Lấy bookings của user | `whereEqualTo("userId", "user01")` |
| Lấy pending bookings | `whereEqualTo("status", "pending")` |
| Lấy bookings theo destination | `whereEqualTo("destinationId", destinationId)` |
| Lấy booking detail | `document(bookingId).get()` |
| Cập nhật trạng thái booking | `update("status", "confirmed")` |

## 8. Sample Data Overview

### 8.1. Destinations

Seed data hiện có 12 destinations:

```text
dest_da_lat_001
dest_da_nang_001
dest_hoi_an_001
dest_hue_001
dest_nha_trang_001
dest_phu_quoc_001
dest_sa_pa_001
dest_ha_long_001
dest_ha_noi_001
dest_can_tho_001
dest_ninh_binh_001
dest_mui_ne_001
```

### 8.2. Services

Seed data hiện có 48 services. Mỗi destination có nhiều dịch vụ thuộc các loại:

```text
hotel
tour
restaurant
```

### 8.3. User Preferences

Seed data hiện có 5 user profiles:

```text
user01
user02
user03
user04
user05
```

### 8.4. Bookings

Seed data hiện có 8 bookings:

```text
book_user01_001
book_user01_002
book_user02_001
book_user02_002
book_user03_001
book_user03_002
book_user04_001
book_user05_001
```

## 9. Validation Rules in Seed Script

Seed script kiểm tra dữ liệu trước khi ghi vào Firestore.

### 9.1. Destination validation

```text
- destinationId, name, city, province không được rỗng
- tags phải là array và không rỗng
- geminiKeywords phải là array và không rỗng
```

### 9.2. Service validation

```text
- destinationId phải tồn tại trong destinations
- type chỉ được là hotel, tour, restaurant
- price phải là number và >= 0
- currency phải là VND
- capacity phải là number và > 0
- available phải là boolean
```

### 9.3. User preference validation

```text
- travelStyle chỉ được là adventure, relaxing, cultural, food
- budgetRange chỉ được là budget, mid, luxury
- groupSize phải là number và > 0
- preferredCities phải là array
- pastItineraries phải là array
```

### 9.4. Booking validation

```text
- userId phải tồn tại trong user_preferences
- serviceId phải tồn tại trong services
- destinationId phải tồn tại trong destinations
- status chỉ được là pending hoặc confirmed
- guestCount phải là number và > 0
- totalPrice phải là number và >= 0
```

## 10. Verification After Seeding

Sau khi chạy script:

```bash
node seedFirestore.js
```

Terminal kỳ vọng hiển thị:

```text
Validating seed data...
Starting Firestore seeding...
Seeded 12 documents into destinations
Seeded 48 documents into services
Seeded 5 documents into user_preferences
Seeded 8 documents into bookings
Running verification queries...
Verified destinations: 12/12 documents
Verified services: 48/48 documents
Verified user_preferences: 5/5 documents
Verified bookings: 8/8 documents
Verified services for Đà Lạt: 4 documents
Verified bookings for user01: 2 documents
Firestore seeding completed successfully.
```

## 11. Android Query Examples

### 11.1. Read destinations

```java
FirebaseFirestore db = FirebaseFirestore.getInstance();

db.collection("destinations")
    .get()
    .addOnSuccessListener(queryDocumentSnapshots -> {
        for (DocumentSnapshot document : queryDocumentSnapshots) {
            String name = document.getString("name");
            String city = document.getString("city");
            Log.d("Firestore", "Destination: " + name + " - " + city);
        }
    })
    .addOnFailureListener(e -> {
        Log.e("Firestore", "Error loading destinations", e);
    });
```

### 11.2. Read services by destination

```java
FirebaseFirestore db = FirebaseFirestore.getInstance();

db.collection("services")
    .whereEqualTo("destinationId", "dest_da_lat_001")
    .whereEqualTo("available", true)
    .get()
    .addOnSuccessListener(queryDocumentSnapshots -> {
        for (DocumentSnapshot document : queryDocumentSnapshots) {
            String name = document.getString("name");
            String type = document.getString("type");
            Long price = document.getLong("price");

            Log.d("Firestore", type + ": " + name + " - " + price);
        }
    })
    .addOnFailureListener(e -> {
        Log.e("Firestore", "Error loading services", e);
    });
```

### 11.3. Create booking

```java
FirebaseFirestore db = FirebaseFirestore.getInstance();

Map<String, Object> booking = new HashMap<>();
booking.put("bookingId", "book_user01_003");
booking.put("userId", "user01");
booking.put("serviceId", "svc_tour_da_nang_001");
booking.put("destinationId", "dest_da_nang_001");
booking.put("status", "pending");
booking.put("bookingDate", FieldValue.serverTimestamp());
booking.put("travelDate", "2026-07-25");
booking.put("guestCount", 2);
booking.put("totalPrice", 1900000);
booking.put("createdAt", FieldValue.serverTimestamp());

db.collection("bookings")
    .document("book_user01_003")
    .set(booking)
    .addOnSuccessListener(aVoid -> {
        Log.d("Firestore", "Booking created successfully");
    })
    .addOnFailureListener(e -> {
        Log.e("Firestore", "Error creating booking", e);
    });
```

## 12. Security Rules Draft

> Ghi chú: Giai đoạn development có thể dùng test mode để seed và kiểm thử nhanh. Trước khi demo/nộp, nên cập nhật security rules. Nếu app chưa tích hợp Firebase Authentication, rules dưới đây chỉ nên xem là proposal.

```js
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    match /destinations/{destinationId} {
      allow read: if true;
      allow write: if false;
    }

    match /services/{serviceId} {
      allow read: if true;
      allow write: if false;
    }

    match /user_preferences/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    match /bookings/{bookingId} {
      allow create: if request.auth != null;
      allow read, update: if request.auth != null && resource.data.userId == request.auth.uid;
      allow delete: if false;
    }
  }
}
```

## 13. Firebase Project Member Access

Team không nên dùng chung một tài khoản Firebase. Người tạo project nên invite từng thành viên theo email Google.

### 13.1. Suggested Roles

| Thành viên | Role đề xuất | Ghi chú |
|---|---|---|
| Trưởng nhóm | Owner | Quản lý project, add/remove members |
| Backend/Firebase member | Editor hoặc Firebase Admin | Seed data, kiểm tra Firestore, chỉnh rules |
| Android member | Editor hoặc Viewer | Lấy `google-services.json`, test Firestore |
| Gemini/AI member | Viewer hoặc Editor | Xem `geminiKeywords`, test prompt |
| Report/document member | Viewer | Chụp screenshot, viết schema document |

### 13.2. Sensitive Files

| File | Có share không? | Ghi chú |
|---|---|---|
| `google-services.json` | Có, cho Android team | File config app |
| `serviceAccountKey.json` | Không share rộng | Chỉ Firebase/backend owner giữ |
| `seedFirestore.js` | Có thể commit | Không chứa private key |
| `.gitignore` | Nên commit | Để chặn private key bị upload |

## 14. Final Checklist

### 14.1. Firestore checklist

```text
[ ] Firebase project đã được tạo
[ ] Firestore đã được enable
[ ] Collection destinations đã có data
[ ] Collection services đã có data
[ ] Collection user_preferences đã có data
[ ] Collection bookings đã có data
[ ] serviceAccountKey.json không bị commit lên GitHub
[ ] seedFirestore.js chạy thành công
```

### 14.2. Data checklist

```text
[ ] destinations có 12 documents
[ ] services có 48 documents
[ ] user_preferences có 5 documents
[ ] bookings có 8 documents
[ ] Mỗi service có destinationId hợp lệ
[ ] Mỗi booking có serviceId hợp lệ
[ ] Mỗi booking có destinationId hợp lệ
[ ] Mỗi booking có userId hợp lệ
```

### 14.3. Query checklist

```text
[ ] Query services theo destinationId chạy được
[ ] Query services theo type chạy được
[ ] Query bookings theo userId chạy được
[ ] Query bookings theo status chạy được
[ ] Đọc user_preferences/user01 được
[ ] Đọc destinations/dest_da_lat_001 được
```

## 15. Conclusion

Firestore schema hiện tại phù hợp với phạm vi MVP của đề tài **Ứng dụng Android hỗ trợ lập kế hoạch du lịch cá nhân hóa sử dụng Gemini Multimodal AI**. Thiết kế gồm 4 root-level collections giúp nhóm dễ triển khai trên Android, dễ seed sample data, dễ kiểm thử booking flow và đủ rõ ràng để Gemini sử dụng dữ liệu điểm đến, keyword và user preferences khi tạo lịch trình cá nhân hóa.
