const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Dữ liệu thông tin trung tâm
const centerInfo = {
  name: 'Trung tâm Đào tạo Tin học Công nghệ Mới',
  address: 'Số 1 Võ Văn Ngân, Phường Linh Chiểu, TP. Thủ Đức, TP.HCM',
  phone: '028 3896 8641',
  email: 'tuyensinh@trungtamtinhoc.edu.vn'
};

// Dữ liệu danh sách khóa học (đúng kiểu dữ liệu yêu cầu)
const courses = [
  {
    id: 1,
    courseName: 'Lập trình Web với ReactJS',
    duration: 45,
    tuition: 3500000,
    description: 'Xây dựng giao diện web hiện đại với React Hooks, Router và REST API.',
    status: true
  },
  {
    id: 2,
    courseName: 'Backend Node.js & Express thực chiến',
    duration: 50,
    tuition: 4000000,
    description: 'Thiết kế RESTful API, xử lý Middleware, xác thực và triển khai Cloud.',
    status: true
  },
  {
    id: 3,
    courseName: 'Cơ sở dữ liệu MySQL & SQL Server',
    duration: 36,
    tuition: 2800000,
    description: 'Thiết kế CSDL quan hệ, tối ưu truy vấn và chuẩn hóa dữ liệu.',
    status: false
  },
  {
    id: 4,
    courseName: 'Lập trình Java Spring Boot',
    duration: 60,
    tuition: 4800000,
    description: 'Phát triển hệ thống Backend doanh nghiệp với Spring Boot và JPA.',
    status: true
  }
];

// Chức năng 1: Kiểm tra trạng thái Server
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Server đang hoạt động bình thường',
    timestamp: new Date().toISOString()
  });
});

// Chức năng 2: Lấy thông tin trung tâm
app.get('/api/center', (req, res) => {
  res.status(200).json({
    success: true,
    data: centerInfo
  });
});

// Chức năng 3: Hiển thị danh sách khóa học (hỗ trợ lọc ?status=true hoặc ?status=false)
app.get('/api/courses', (req, res) => {
  const { status } = req.query;

  if (status !== undefined) {
    if (status !== 'true' && status !== 'false') {
      return res.status(400).json({
        success: false,
        message: 'Tham số status chỉ chấp nhận giá trị true hoặc false'
      });
    }

    const isOpen = status === 'true';
    const filteredCourses = courses.filter((course) => course.status === isOpen);

    return res.status(200).json({
      success: true,
      total: filteredCourses.length,
      data: filteredCourses
    });
  }

  res.status(200).json({
    success: true,
    total: courses.length,
    data: courses
  });
});

// Chức năng 5: Tìm kiếm khóa học theo tên (không phân biệt hoa thường)
app.get('/api/courses/search', (req, res) => {
  const keyword = (req.query.name || '').trim().toLowerCase();

  if (!keyword) {
    return res.status(400).json({
      success: false,
      message: 'Vui lòng truyền từ khóa tìm kiếm qua tham số ?name='
    });
  }

  const matchedCourses = courses.filter((course) =>
    course.courseName.toLowerCase().includes(keyword)
  );

  res.status(200).json({
    success: true,
    total: matchedCourses.length,
    data: matchedCourses
  });
});

// Chức năng 4: Xem chi tiết khóa học theo ID
app.get('/api/courses/:id', (req, res) => {
  const courseId = Number(req.params.id);

  if (Number.isNaN(courseId)) {
    return res.status(400).json({
      success: false,
      message: 'Mã khóa học phải là một số hợp lệ'
    });
  }

  const course = courses.find((item) => item.id === courseId);

  if (!course) {
    return res.status(404).json({
      success: false,
      message: `Không tìm thấy khóa học có mã id = ${courseId}`
    });
  }

  res.status(200).json({
    success: true,
    data: course
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});