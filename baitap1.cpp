#include<iostream> 
using namespace std;

int main(){
   int n;
   cin >> n;
   if(n < 0){
    cout << "N ko hop le";
    return 0;
   }
   int soBanDau = n;
   int soDao = 0;

   while (n > 0){
    int soCuoicung = n%10;
    n = n / 10;
    soDao = soDao * 10 + soCuoicung;

   }
  
   cout << ((soDao == soBanDau)? "Yes" : "NO");
}