#include <iostream>
using namespace std;

int main(){
    int n, a[1001];
    cin >> n;

    for (int i = 0; i < n; i++)
    cin >> a[i];

    int mx = a[0];
    for (int i = 1; i < n; i++)
        if (a[i] > mx)
        mx = a[i];
        cout << mx;

    for (int i = 0; i < n; i++)
        if (a[i] == mx)
        cout << " " << i + 1;
        cout << endl;
        
    return 0;
}