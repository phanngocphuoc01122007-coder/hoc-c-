#include <iostream>
#include <iomanip>
#include <string>
using namespace std;

int main() {
    float suckhoe[3];
    string hoTen;

    cout << "Nhap Ho Ten: ";
    getline(cin, hoTen);   // đọc cả họ tên có khoảng trắng

    cout << "Nhap chieu cao (cm): ";
    cin >> suckhoe[0];

    cout << "Nhap can nang (kg): ";
    cin >> suckhoe[1];

    do {
        cout << "Nhap do sang mat (thang 10, tu 0 den 10): ";
        cin >> suckhoe[2];
        if (suckhoe[2] < 0 || suckhoe[2] > 10) {
            cout << "LOI! KHONG HOP LE, VUI LONG NHAP LAI!\n";
        }
    } while (suckhoe[2] < 0 || suckhoe[2] > 10);

    // Tính BMI = cân nặng (kg) / (chiều cao (m))^2
    float chieuCaoM = suckhoe[0] / 100;
    float bmi = suckhoe[1] / (chieuCaoM * chieuCaoM);

    cout << fixed << setprecision(2);
    cout << "\n========= THONG TIN SUC KHOE =========\n";
    cout << " Ho Ten     : " << hoTen << endl;

    // Chiều cao
    cout << " Chieu cao  : " << suckhoe[0] << " cm -> ";
    if (suckhoe[0] < 150) {
        cout << "Thap hon so voi nguoi truong thanh\n";
    } else if (suckhoe[0] <= 180) {
        cout << "Binh thuong\n";
    } else {
        cout << "Cao hon so voi muc trung binh\n";
    }

    // Cân nặng (theo BMI)
    cout << " Can nang   : " << suckhoe[1] << " kg (BMI = " << bmi << ") -> ";
    if (bmi < 18.5f) {
        cout << "Thieu can (gay)\n";
    } else if (bmi < 23.0f) {
        cout << "Binh thuong\n";
    } else if (bmi < 25.0f) {
        cout << "Thua can\n";
    } else {
        cout << "Beo phi\n";
    }

    // Độ sáng mắt
    cout << " Do sang mat: " << suckhoe[2] << " /10 -> ";
    if (suckhoe[2] < 5) {
        cout << "Thi luc yeu, nen di kham mat\n";
    } else if (suckhoe[2] < 8) {
        cout << "Thi luc trung binh\n";
    } else {
        cout << "Thi luc tot\n";
    }

    return 0;
}