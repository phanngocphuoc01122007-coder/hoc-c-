#include<iostream>
#include<string>
#include<algorithm>
#include<cctype>
using namespace std;

int main(){
    float diemthi;
    string khu_vuc;

    cout << "nhap diem thi: ";
    cin >> diemthi;
    cout << "nhap khu vuc: ";
    cin >> khu_vuc;

    // chuyển về chữ thường TRƯỚC khi so sánh
    transform(khu_vuc.begin(), khu_vuc.end(), khu_vuc.begin(), ::tolower);

    double diemUuTien = 0;
    if (khu_vuc == "kv1"){
        diemUuTien = 0.75;
    } else {
        if (khu_vuc == "kv2"){
            diemUuTien = 0.5;
        } else {
            diemUuTien = 0;
        }
    }

    double diemSauCong = diemthi + diemUuTien;

    if (diemSauCong >= 20){
        cout << "diem sau khi cong uu tien: " << diemSauCong << endl;
    } else {
        cout << "khong du dieu kien xet tuyen" << endl;
    }

    return 0;
}