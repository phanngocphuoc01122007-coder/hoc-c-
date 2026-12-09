#include<iostream>
using namespace std;

int main(){
    int n;
    cin >> n;

    int uoc = 0;
    for (int i = 2; i < n; i++){
        if(n % i == 0){
            uoc = i;
            break;
        }
    }
    if (uoc == 0){
        cout << "N la so nguyen to \n";
    }else{
        cout << uoc << endl;
    }
    return 0;
}