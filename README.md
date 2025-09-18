Hướng Dẫn Cài Đặt và Chạy Project
Đây là một project được xây dựng trên nền tảng Node.js sử dụng kiến trúc MVC (Model-View-Controller), tích hợp các thư viện phổ biến như Express, Mongoose, và EJS để tạo một ứng dụng web hoàn chỉnh với các chức năng CRUD (Create, Read, Update, Delete) và xác thực người dùng.

Các Yêu Cầu Trước Khi Cài Đặt
Trước khi bắt đầu, đảm bảo rằng bạn đã cài đặt các công cụ sau trên máy tính của mình:

Node.js: Phiên bản 14 trở lên.

npm: Trình quản lý gói của Node.js, được cài đặt kèm theo Node.js.

MongoDB: Cơ sở dữ liệu NoSQL. Bạn có thể cài đặt MongoDB Community Server hoặc sử dụng một dịch vụ MongoDB Atlas.

Cài Đặt
Giải nén file project: Giải nén file nén .rar của project.

Mở Terminal hoặc Command Prompt: Di chuyển vào thư mục gốc của project đã giải nén.

Bash

cd <tên-thư-mục-project>
Cài đặt các thư viện: Chạy lệnh sau để cài đặt tất cả các dependencies cần thiết.

Bash

npm install
Cấu Hình
Tạo file môi trường: Trong thư mục gốc của project, tạo một file mới có tên .env.

Cấu hình biến môi trường: Mở file .env và sao chép nội dung từ file .env.example vào. Sau đó, chỉnh sửa các giá trị nếu cần.

MONGO_URI=mongodb://127.0.0.1:27017/product_supplier_auth_db
PORT=3000
SESSION_SECRET=change_this_secret
MONGO_URI: Đường dẫn kết nối đến MongoDB. Nếu bạn đang chạy MongoDB cục bộ, đường dẫn mặc định là mongodb://127.0.0.1:27017/product_supplier_auth_db.

PORT: Cổng mà ứng dụng sẽ chạy. Mặc định là 3000.

SESSION_SECRET: Một chuỗi bí mật để mã hóa session. Bạn nên thay đổi chuỗi này để đảm bảo an toàn.

Chạy Project
Sau khi đã hoàn tất cài đặt và cấu hình, bạn có thể chạy project bằng lệnh sau:

Bash

npm start
Project sẽ được khởi động và chạy tại địa chỉ http://localhost:3000 (hoặc cổng mà bạn đã cấu hình trong file .env).
