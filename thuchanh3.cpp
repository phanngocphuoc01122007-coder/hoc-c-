#include<iostream>
using namespace std;

int main(){
   int n;
   cout <<"nhap n: ";
   cin >> n;

   int a[100];
   int tong = 0;

   for (int i = 0; i < n; i++){
    cin >> a[i];
    if(a[i] % 2 == 0){
        tong += a[i];
    }

   }
   cout << tong << endl;
   return 0;
}