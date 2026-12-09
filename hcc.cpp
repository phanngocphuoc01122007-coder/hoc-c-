#include<iostream>
using namespace std;

int main(){
    int N;
    cout <<"nhap N: ";
    cin >> N;

    int i = 0;
    while (true){
        if (i > N){
            cout << "het roi";
            break;
        }
        cout << i << " ";
        i++;
    }
    cout << endl;

    return 0;
}