#include <iostream>
#include <iomanip>
using namespace std;

// BTVN 3 — Hàm có tham số mặc định (bắt buộc):
// Đề bài: Viết chương trình (file baitap3.cpp) có hàm tinhTienHang(soLuong, donGia, phanTramGiam = 0) trả về số tiền phải trả sau khi trừ phần trăm giảm giá. Gọi thử 3 lần: không giảm giá, giảm 10%, giảm 50%. In kết quả từng lần.

double tinhTienHang(double soLuong, double donGia, double phanTramGiam = 0) {
    double tongTien = soLuong * donGia;
    return tongTien - tongTien * phanTramGiam / 100;
}

int main(){
    int soLuong;
    double donGia;

    cout << "nhap so luong: ";
    cin >> soLuong;

    cout << "nhap don gia: ";
    cin >> donGia;

    cout << fixed << setprecision(2);
    cout << "\n----------------------------------------------------------\n";
    cout << "Khong giam gia: " << tinhTienHang(soLuong, donGia) << endl;
    cout << "Giam 10%: " << tinhTienHang(soLuong, donGia, 10) << endl;
    cout << "giam 50%: " << tinhTienHang(soLuong, donGia, 50) << endl;

    return 0;
}