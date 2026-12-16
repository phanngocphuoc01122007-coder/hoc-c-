#include<iostream>
#include<string>
using namespace std;

int main(){
   string menu[4] = {
      "1. Nhap diem mot mon",
      "2. xem diem trung binh",
      "3. xem tong so mon da nhap",
      "0. Thoat"
   };
   
   int chucnang;
   float diem, tongDiem = 0;
   int soMon = 0;

   do{
      cout << "/n ======= Quan Ly Diem =======" << endl;
      for(int i = 0; i < 4; i++){
         cout << menu[i] <<endl;
      }
      cout <<"chon chuc nang: ";
      cin >> chucnang;

      switch (chucnang){
         case 1: 
            cout << "nhap diem: ";
            cin >> diem;
            if(diem < 0 || diem > 10){
               cout << "LOI! diem khong hop le, vui long nhap lai\n";
               cin >> diem;
            }
            tongDiem += diem;
            soMon++;
            break;
         case 2:
            if(soMon == 0){
               cout <<"chua co du lieu" << endl;
            }else {
               cout << "diem trung binh " << tongDiem / soMon << endl;
            }
            break;
         case 3: 
            cout <<"so mon da nhap: " << soMon << endl;
            break;
         case 0:
            cout << "cam on da su dung! TAM BIET" << endl;
            break;
         default:
            cout << "Lua chon khong hop le" << endl;
            break;
      }
   }while( chucnang !=0);
   
   return 0;
}