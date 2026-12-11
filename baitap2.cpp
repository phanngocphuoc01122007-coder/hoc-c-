#include <iostream>
using namespace std;

int main() {
    int luaChon = 3, diem = -1;
    do{
        cout << "1. Nhap diem| 2. xem diem vua nhap| 3. thoat " << endl;
        cout << "Moi nhap lua chon: ";
        cin >> luaChon;

        switch (luaChon){
            case 1:
                cout <<"Nhap diem: ";
                cin >> diem;
                if (diem < 0 || diem > 10){
                    cout << "Diem Khong Hop Le \n";
                    diem = -1;
                }
                break;

                case 2:
                if (diem != -1){
                    cout << "Diem la: " << diem << endl;
                }else{
                    cout << "chua co diem \n";
                }
                break;
            case 3:
                return 0;
            default:
                break;
        }
    }while (luaChon != 3);

}
