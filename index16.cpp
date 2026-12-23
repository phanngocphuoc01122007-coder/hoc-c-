#include <iostream>
using namespace std;

// tinhDienTichHCN(chieuDai, chieuRong) tính diện tích hình chữ nhật.
// Viết thêm hàm tinhChuVi(chieuDai, chieuRong = 0) — nếu không truyền
// chiều rộng, coi đây là hình vuông và tự lấy chiều rộng bằng chiều dài.

double tinhDienTichHCN (double chieudai, double chieurong){
        return chieudai * chieurong;

}

double tinhChuVi (double chieuDai, double chieurong = 0){
    chieurong = (chieurong == 0) ? chieuDai : chieurong;
    cout << (chieuDai + chieurong) * 2;
}

int main() {
    double chieudai, chieurong;
    cout << "nhap chieu dai (cm): ";
    cin >> chieudai;

    cout << "nhap chieu rong (cm): ";
    cin >> chieurong;

    cout << "Dien tich HCN: " << tinhDienTichHCN(chieudai, chieurong) << "cm2"<< endl;
    cout << "chu vi HCN: " << tinhChuVi(chieudai, chieurong) << "cm2" << endl;
    cout << "chu vi hinh vuong: " << tinhChuVi(chieudai) << "cm2" << endl;

    return 0;
}

