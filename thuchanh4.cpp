#include<iostream>
#include<string>
using namespace std;

//Nhập số lượng sinh viên n. Dùng vòng lặp nhập điểm của n sinh viên
//vào 1 mảng số thực. Sau đó xuất lại toàn bộ bảng điểm ra màn hình,
//mỗi điểm cách nhau 1 khoảng trắng (điểm in ra dưới dạng chữ) .
//8,5 – 10,0	A	4,0	Đạt
//7,0 – 8,4	B	3,0	Đạt
//5,5 – 6,9	C	2,0	Đạt
//4,0 – 5,4	D	1,0	Đạt
//Dưới 4,0	F	0,0	Trượt môn

char diemchu(float diem) {
    if(diem >= 8.5f) return 'A';
    if(diem >= 7.0f) return 'B';
    if(diem >= 5.5f) return 'C';
    if(diem >= 4.0f) return 'D';
    return 'F';
}
string ketQUa(float diem) {
    if(diem >= 4.0f) return "DAT";
    return "TRUOT MON";

}
int main(){
    int n;
    do{
        cout << "Nhap so luong sinh vien(n): ";
        cin >> n;
        if(n <= 0){
            cout <<"LOI! n phai lon hon 0, vui long nhap lai\n";
        }
    }while(n <= 0);

    float * diem = new float[n];

    for(int i = 0; i < n; i++ ){
        do{
            cout <<"nhap diem sinh vien thu " << i + 1 << " (0 - 10): ";
            cin >> diem[i];
            if(diem[i] < 0 || diem[i] > 10){
                cout <<"LOI! vui long nhap lai diem\n";
            }
        }while(diem[i] < 0 || diem[i] > 10);
    }
    cout <<"============ BANG DIEM ============\n";
    for(int i = 0; i < n; i++){
        cout << "sinh vien " << i + 1 <<": " << diemchu(diem[i]) << " " << ketQUa(diem[i]) << endl;
    }
    delete[] diem;
    return 0;
}