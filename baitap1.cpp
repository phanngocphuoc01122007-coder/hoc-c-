#include<iostream>
using namespace std;

int main (){
    int nam;
    cout <<"nhap nam bat ki: ";
    cin >> nam;

    if(nam % 4 == 0 && nam % 100 != 0 || nam % 400 == 0 ){
        cout << "nam nhuan\n";
    }else{
        cout <<"nam ko nhuan\n";
    }

    return 0;
}