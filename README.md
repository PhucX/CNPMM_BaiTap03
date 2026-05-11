# FullStack ExpressJS ReactJS MongoDB

Dự án bài tập FullStack sử dụng **ExpressJS**, **ReactJS**, **MongoDB**, **Mongoose**, **JWT** và **Ant Design**.

**Tác giả:** Nguyễn Trọng Phúc

## Công nghệ sử dụng

- Backend: Node.js, ExpressJS, Mongoose, JWT, bcrypt, EJS
- Frontend: ReactJS, Vite, React Router DOM, Axios, Ant Design
- Database: MongoDB local hoặc MongoDB chạy bằng Docker
- API testing: Postman

## Cấu trúc thư mục

```text
BaiTap_03/
├── FullStackNodeJS01/
│   ├── ExpressJS01/
│   │   ├── src/
│   │   │   ├── config/
│   │   │   ├── controllers/
│   │   │   ├── middleware/
│   │   │   ├── models/
│   │   │   ├── routes/
│   │   │   ├── services/
│   │   │   ├── views/
│   │   │   └── server.js
│   │   ├── .env
│   │   └── package.json
│   └── ReactJS01/
│       └── reactjs01/
│           ├── src/
│           │   ├── components/
│           │   ├── pages/
│           │   ├── styles/
│           │   ├── util/
│           │   ├── App.jsx
│           │   └── main.jsx
│           ├── .env.development
│           └── package.json
├── postman-collection.json
├── postman-environment.json
└── README.md
```

## Yêu cầu cài đặt

- Node.js >= 18
- npm
- Docker Desktop hoặc MongoDB local
- Postman

## Chạy MongoDB bằng Docker

Nếu bạn dùng Docker Desktop, chạy MongoDB bằng lệnh:

```powershell
docker run -d --name mongodb-local -p 27017:27017 -v mongodb_data:/data/db mongo:8
```

Nếu container đã tạo trước đó, chỉ cần bật lại:

```powershell
docker start mongodb-local
```

Kiểm tra container:

```powershell
docker ps
```

MongoDB sẽ chạy tại:

```text
mongodb://localhost:27017
```

## Chạy Backend

Mở terminal tại thư mục gốc dự án rồi chạy:

```powershell
cd FullStackNodeJS01\ExpressJS01
npm install
npm start
```

Backend chạy tại:

```text
http://localhost:8080
```

File cấu hình backend:

```env
NODE_ENV=development
PORT=8080
MONGO_DB_URL=mongodb://localhost:27017/fullstack02
JWT_SECRET=nguyen_trong_phuc_jwt_secret
JWT_EXPIRE=1h
```

Khi chạy thành công sẽ thấy:

```text
Connected to database
Backend Nodejs App listening on port 8080
```

## Chạy Frontend

Mở terminal khác rồi chạy:

```powershell
cd FullStackNodeJS01\ReactJS01\reactjs01
npm install
npm run dev
```

Frontend chạy tại:

```text
http://localhost:5173
```

Frontend gọi backend qua biến môi trường:

```env
VITE_BACKEND_URL=http://localhost:8080
```

## API chính

| Chức năng | Method | URL | Token |
|---|---:|---|---|
| Web homepage | GET | `/` | Không |
| API homepage | GET | `/v1/api` | Không |
| Register | POST | `/v1/api/register` | Không |
| Login | POST | `/v1/api/login` | Không |
| Get users | GET | `/v1/api/user` | Có |
| Get account | GET | `/v1/api/account` | Có |

## Test bằng Postman

Import 2 file sau vào Postman:

```text
postman-collection.json
postman-environment.json
```

Sau khi import:

1. Chọn environment **FullStack Local Ready** hoặc environment vừa import.
2. Đảm bảo backend đang chạy tại `http://localhost:8080`.
3. Chạy request theo thứ tự:

```text
1. WEB HOMEPAGE
2. API HOMEPAGE
3. REGISTER
4. LOGIN
5. GET USERS
6. GET ACCOUNT
TEST: Get Users Without Token
TEST: Login Wrong Password
TEST: Login Missing Email
```

Request `REGISTER` sẽ tự sinh email mới, request `LOGIN` sẽ tự lưu `access_token` vào environment để các request cần token sử dụng.

## Luồng hoạt động

```text
ReactJS Frontend
    -> Axios gửi request kèm Bearer Token
ExpressJS Backend :8080
    -> /v1/api/register: tạo user, hash password bằng bcrypt
    -> /v1/api/login: kiểm tra password, tạo JWT
    -> /v1/api/user: lấy danh sách user, cần token
    -> /v1/api/account: lấy thông tin account từ token
MongoDB :27017/fullstack02
```
