#include <iostream>
#include <iomanip>
using namespace std;

// BTVN 1 — Bộ hàm tính toán hình học (bắt buộc):
// Đề bài: Viết chương trình (file baitap1.cpp) gồm 4 hàm đều có return: tinhDienTichHCN(dai, rong), tinhChuViHCN(dai, rong), tinhDienTichTronVoiBanKinh(r) và tinhChuViTron(r). Dùng hằng số PI = 3.14159. Trong main() gọi cả 4 hàm và in kết quả có 2 chữ số thập phân.
const double PI = 3.14159;

double tinhDienTichHCN(double dai, double rong) {
    return dai * rong;
}

double tinhChuViHCN(double dai, double rong) {
    return (dai + rong) * 2;
}

double tinhDienTichTronVoiBanKinh(double r) {
    return PI * r * r;
}

double tinhChuViTron(double r) {
    return 2 * PI * r;
}

int main(){
    double dai, rong, r;
    cout << "nhap chieu dai: ";
    cin >> dai;

    cout << "nhap chieu rong: ";
    cin >> rong;

    cout << "nhap ban kinh: ";
    cin >> r;

    cout << fixed << setprecision(2);
    cout << "Dien tich HCN: " << tinhDienTichHCN(dai, rong) << endl;
    cout << "Chu vi HCN: " << tinhChuViHCN(dai, rong) << endl;
    cout << "Dien tich hinh tron voi ban kinh: " << tinhDienTichTronVoiBanKinh(r) << endl;
    cout << "Chu vi hinh tron: " << tinhChuViTron(r) << endl;

    return 0;
}