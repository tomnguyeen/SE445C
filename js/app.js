/************************************************************
 *  app.js — Quản lý dữ liệu demo bằng localStorage
 ************************************************************/

/* ---------------------- 1. DỮ LIỆU MẪU --------------------- */

// Dữ liệu nhân viên
const sampleEmployees = [
    {
        id: 1,
        employeeId: 1,
        name: "Tho-ho_ten_nhan_vien1",
        birthday: "07/10/2023",
        gender: "Ban-gioi_tinh1",
        hometown: "Tho-que_quan1",
        marital: "Tho-hon_nhan1",
        cccd: "70",
        phone: "30",
        jobType: "Tho-loai_nhan_vien1",
        department: "Tho-phong_ban1",
        position: "Tho-chuc_vu1",
        status: "Tho-tinh_trang1"
    },
    {
        id: 2,
        employeeId: 2,
        name: "Tho-ho_ten_nhan_vien2",
        birthday: "07/12/2023",
        gender: "Ban-gioi_tinh2",
        hometown: "Tho-que_quan2",
        marital: "Tho-hon_nhan2",
        cccd: "80",
        phone: "40",
        jobType: "Tho-loai_nhan_vien2",
        department: "Tho-phong_ban2",
        position: "Tho-chuc_vu2",
        status: "Tho-tinh_trang2"
    }
];

// Dữ liệu bảng lương
const samplePayroll = [
    {
        id: 1,
        employeeId: 1,
        employeeName: "Ban-ho_ten_nhan_vien1",
        birthday: "10/17/2023",
        position: "Ban-chuc_vu1",
        workDays: "Ban-ngay_cong1",
        salary: 90,
        bonus: 80,
        checkDate: "10/17/2023"
    },
    {
        id: 2,
        employeeId: 2,
        employeeName: "Ban-ho_ten_nhan_vien2",
        birthday: "10/12/2023",
        position: "Ban-chuc_vu2",
        workDays: "Ban-ngay_cong2",
        salary: 75,
        bonus: 50,
        checkDate: "10/12/2023"
    }
];

/* ------------------- 2. KHỞI TẠO LOCALSTORAGE  ------------------- */

function initLocalStorage() {
    if (!localStorage.getItem("employees")) {
        localStorage.setItem("employees", JSON.stringify(sampleEmployees));
    }
    if (!localStorage.getItem("payroll")) {
        localStorage.setItem("payroll", JSON.stringify(samplePayroll));
    }
}

initLocalStorage();

/* ---------------------- 3. HÀM QUẢN LÝ DỮ LIỆU --------------------- */

// Lấy danh sách nhân viên
function getEmployees() {
    return JSON.parse(localStorage.getItem("employees"));
}

// Lấy bảng lương
function getPayroll() {
    return JSON.parse(localStorage.getItem("payroll"));
}

// Lưu lại employees
function saveEmployees(data) {
    localStorage.setItem("employees", JSON.stringify(data));
}

// Lưu lại payroll
function savePayroll(data) {
    localStorage.setItem("payroll", JSON.stringify(data));
}

// Lấy nhân viên theo ID
function getEmployeeById(id) {
    const list = getEmployees();
    return list.find(e => e.id == id);
}

// Lấy payroll theo ID
function getPayrollById(id) {
    const list = getPayroll();
    return list.find(e => e.id == id);
}

// Xoá nhân viên
function deleteEmployee(id) {
    let list = getEmployees().filter(e => e.id != id);
    saveEmployees(list);
}

// Xoá payroll
function deletePayroll(id) {
    let list = getPayroll().filter(p => p.id != id);
    savePayroll(list);
}

/* ---------------------- 4. UPDATE DỮ LIỆU --------------------- */

// Cập nhật nhân viên
function updateEmployee(updated) {
    let list = getEmployees();
    let index = list.findIndex(e => e.id == updated.id);
    list[index] = updated;
    saveEmployees(list);
}

// Cập nhật payroll
function updatePayroll(updated) {
    let list = getPayroll();
    let index = list.findIndex(p => p.id == updated.id);
    list[index] = updated;
    savePayroll(list);
}

/* ---------------------- 5. HỖ TRỢ FILTER --------------------- */

function filterList(list, field, keyword) {
    if (!field || keyword.trim() === "") return list;

    keyword = keyword.toLowerCase();

    return list.filter(item =>
        String(item[field]).toLowerCase().includes(keyword)
    );
}

/* ---------------------- 6. GET QUERY PARAM --------------------- */

function getQueryParam(param) {
    const url = new URL(window.location.href);
    return url.searchParams.get(param);
}

/************************************************************
 *  HẾT FILE app.js
 ************************************************************/
