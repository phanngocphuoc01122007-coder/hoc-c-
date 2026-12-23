#include <iostream>
#include <string>
using namespace std;

string xeploai(double diem) {
    if (diem >= 8){
        return "gioi\n";
    }else if (diem >= 6.5){
        return "kha\n";
    }else if (diem >= 5 ){
        return "trung binh\n";
    }else{
        return "yeu\n";
    }
}

void chaoMung (string ten, double diem, int soLan) {

    for (int i = 0; i < soLan; i++) {
        cout << "chao mung " << ten << " đat duoc so lan hoc sinh " << xeploai(diem) << " la: " << i + 1 << endl;
    }
    
} 

int main(){
   string ten;
   cout << "nhap ten cua ban: ";
    getline(cin, ten);
  
    double diem;
   cout << "nhap diem cua ban: ";
   cin >> diem;

   int solan;
   cout << "nhap so lan: ";
   cin >> solan;

   chaoMung(ten, diem, solan);

   return 0;
}
