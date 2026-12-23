#include <iostream>
using namespace std;

// BTVN 2 — Hàm kiểm tra với giá trị trả về bool (bắt buộc):
// Đề bài: Viết chương trình (file baitap2.cpp) gồm 3 hàm trả về kiểu bool: laSoChan(n), laSoNguyenTo(n) và laNamNhuan(nam). Trong main() nhập 1 số và 1 năm rồi gọi cả 3 hàm, in kết quả dạng “Co” hoặc “Khong”. Gợi ý: hàm trả về bool dùng được thẳng trong câu lệnh if.

bool laSoChan( int n) {
    return n % 2 == 0;
}

bool laSoNguyenTo (int n) {
    if (n < 2) return false;
    for (int i = 2; i <= n / i; i++){
        if( n % i == 0) return false;
    }
    return true;
}

bool laNamNhuan (int nam) {
    return (nam % 400 == 0) || (nam % 4 == 0 && nam % 100 != 0);
}

int main(){
    int n, nam;
    cout << "nhap so n: ";
    cin >> n;

    cout << "nhap nam: ";
    cin >> nam;

    cout <<"\n--------------------------------\n";

    cout << "so chan: ";
    if(laSoChan(n)) cout << "CO" << endl;
    else cout << "KHONG" << endl;

    cout << "So nguyen to: ";
    if(laSoNguyenTo(n)) cout << "CO" << endl;
    else cout << "KHONG" << endl;

    cout << "Nam Nhuan: ";
    if(laNamNhuan(nam)) cout << "CO" << endl;
    else cout << "KHONG" << endl;

    return 0;
}