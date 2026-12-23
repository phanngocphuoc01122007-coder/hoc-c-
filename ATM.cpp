#include <iostream>
#include <string>
using namespace std;

int main() {
    string menu[5] = {
        "1. rut tien",
        "2. bao cao so du",
        "3. tra cuu thong tin",
        "4. lich su giao dich",
        "0. thoat"
    };

    int luaChon;
    char xacNhan;
    long long soDu = 5000000000;
    long long soTien;
    long long lichSu[100];
    int soGiaoDich = 0;

    do {
        cout << "\n===== ATM =====\n";
        for (int i = 0; i < 5; i++) {
            cout << menu[i] << endl;
        }
        cout << "Nhap lua chon: ";
        if (!(cin >> luaChon)) break;   // nhap chu thi thoat

        switch (luaChon) {
            case 1:
                cout << "Ban muon rut tien? (Y/N): ";
                cin >> xacNhan;
                if (xacNhan == 'Y' || xacNhan == 'y') {
                    cout << "Nhap so tien: ";
                    if (!(cin >> soTien)) return 0;
                    if (soTien <= 0) {
                        cout << "So tien khong hop le\n";
                    } else if (soTien > soDu) {
                        cout << "So du khong du\n";
                    } else if (soGiaoDich >= 100) {
                        cout << "Da het luot giao dich\n";
                    } else {
                        soDu -= soTien;
                        lichSu[soGiaoDich] = soTien;
                        soGiaoDich++;
                        cout << "Rut tien thanh cong\n";
                    }
                }
                break;
            case 2:
                cout << "So du: " << soDu << " VND\n";
                break;
            case 3:
                cout << "Chu tai khoan: Nguyen Van A\n";
                cout << "So tai khoan: 123456789\n";
                break;
            case 4:
                if (soGiaoDich == 0) cout << "Chua co giao dich\n";
                for (int i = 0; i < soGiaoDich; i++) {
                    cout << i + 1 << ". Rut " << lichSu[i] << " VND\n";
                }
                break;
            case 0:
                cout << "Tam biet!\n";
                break;
            default:
                cout << "Lua chon khong hop le\n";
        }

        if (luaChon != 0) {
            cout << "\nBan co muon xem lai menu? (Y/N): ";
            cin >> xacNhan;
            if (xacNhan != 'Y' && xacNhan != 'y') {
                cout << "Tam biet!\n";
                luaChon = 0;    // de thoat vong lap
            }
        }
    } while (luaChon != 0);

    return 0;
}